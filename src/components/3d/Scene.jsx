'use client';

import { useEffect, useMemo, useRef, useState } from 'react';
import { Canvas, useFrame } from '@react-three/fiber';
import * as THREE from 'three';
import { sceneState } from '@/lib/scene-state';

const SHAPE_COUNT = 5;

// Per-shape placement of the whole cloud. Index order matches SHAPES.
const LAYOUT = [
  { x: 3.0, y: 0.75, z: 0, scale: 0.8, rotX: -0.5, rotZ: 0, opacity: 0.8 }, // chip
  { x: 2.9, y: 0, z: 0, scale: 0.8, rotX: 0, rotZ: 0, opacity: 0.95 }, // terminal
  { x: 1.6, y: -0.1, z: -0.8, scale: 1, rotX: 0.12, rotZ: 0, opacity: 0.55 }, // racks
  { x: 0, y: -2.1, z: 0, scale: 1.1, rotX: 0.55, rotZ: 0, opacity: 0.5 }, // bus
  { x: 0, y: 0.1, z: 0, scale: 1, compactScale: 0.33, rotX: 0, rotZ: 0, opacity: 0.55 }, // code
];

function mulberry32(seed) {
  let a = seed;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/**
 * Builds a point sampler from line segments, filled bars and dots.
 * Primitives are chosen in proportion to their length (or explicit weight) so density stays even.
 */
function makeSampler(prims, rand, gauss) {
  const weights = prims.map((p) => {
    if (p.weight !== undefined) return p.weight;
    const len = Math.hypot(p.b[0] - p.a[0], p.b[1] - p.a[1], p.b[2] - p.a[2]);
    return len * (p.density ?? 1);
  });
  const total = weights.reduce((s, w) => s + w, 0);
  const cumulative = [];
  weights.reduce((acc, w, i) => (cumulative[i] = acc + w / total), 0);

  return () => {
    const r = rand();
    let i = cumulative.findIndex((c) => r <= c);
    if (i < 0) i = prims.length - 1;
    const p = prims[i];
    const zj = gauss() * (p.depth ?? 0.02);

    if (p.dot) {
      const angle = rand() * Math.PI * 2;
      const radius = p.r * Math.sqrt(rand());
      return [p.dot[0] + Math.cos(angle) * radius, p.dot[1] + Math.sin(angle) * radius, p.dot[2] + zj];
    }

    const t = rand();
    const x = p.a[0] + (p.b[0] - p.a[0]) * t;
    const y = p.a[1] + (p.b[1] - p.a[1]) * t;
    const z = p.a[2] + (p.b[2] - p.a[2]) * t;
    if (p.fill) {
      // Solid stroke: spread evenly across the stroke width in the XY plane.
      const dx = p.b[0] - p.a[0];
      const dy = p.b[1] - p.a[1];
      const len = Math.hypot(dx, dy) || 1;
      const offset = (rand() - 0.5) * p.fill;
      return [x + (-dy / len) * offset, y + (dx / len) * offset, z + zj];
    }
    const w = p.w ?? 0.015;
    return [x + gauss() * w, y + gauss() * w, z + gauss() * w + zj];
  };
}

const seg = (a, b, opts = {}) => ({ a, b, ...opts });

function chipPrims(rand) {
  const prims = [];
  const H = 1.1;
  const box = (h, opts) => [
    seg([-h, -h, 0], [h, -h, 0], opts),
    seg([h, -h, 0], [h, h, 0], opts),
    seg([h, h, 0], [-h, h, 0], opts),
    seg([-h, h, 0], [-h, -h, 0], opts),
  ];
  prims.push(...box(H, { w: 0.02, density: 2.2 }));
  prims.push(...box(0.62, { w: 0.015, density: 1.6 }));
  for (let k = -2; k <= 2; k++) {
    const v = k * 0.2;
    prims.push(seg([-0.5, v, 0], [0.5, v, 0], { w: 0.008, density: 0.8 }));
    prims.push(seg([v, -0.5, 0], [v, 0.5, 0], { w: 0.008, density: 0.8 }));
  }

  // Pins on each side, with circuit traces leaving some of them.
  const sides = [
    [1, 0],
    [-1, 0],
    [0, 1],
    [0, -1],
  ];
  sides.forEach(([sx, sy]) => {
    for (let k = 0; k < 9; k++) {
      const along = -0.88 + k * 0.22;
      const px = sx !== 0 ? sx * H : along;
      const py = sy !== 0 ? sy * H : along;
      const ex = px + sx * 0.32;
      const ey = py + sy * 0.32;
      prims.push(seg([px, py, 0], [ex, ey, 0], { w: 0.018, density: 2.5 }));

      if (rand() < 0.7) {
        const run1 = 0.2 + rand() * 0.6;
        const bend = (rand() < 0.5 ? -1 : 1) * (0.15 + rand() * 0.35);
        const run2 = 0.2 + rand() * 0.9;
        const p1 = [ex + sx * run1, ey + sy * run1, 0];
        const p2 = [p1[0] + sx * Math.abs(bend) + sy * bend, p1[1] + sy * Math.abs(bend) + sx * bend, 0];
        const p3 = [p2[0] + sx * run2, p2[1] + sy * run2, 0];
        prims.push(seg([ex, ey, 0], p1, { w: 0.01 }));
        prims.push(seg(p1, p2, { w: 0.01 }));
        prims.push(seg(p2, p3, { w: 0.01 }));
        prims.push({ dot: p3, r: 0.07, weight: 0.12 });
      }
    }
  });
  return prims;
}

function terminalPrims(rand) {
  const W = 2.3;
  const Hh = 1.5;
  const prims = [
    seg([-W, Hh, 0], [W, Hh, 0], { w: 0.014 }),
    seg([W, Hh, 0], [W, -Hh, 0], { w: 0.014 }),
    seg([W, -Hh, 0], [-W, -Hh, 0], { w: 0.014 }),
    seg([-W, -Hh, 0], [-W, Hh, 0], { w: 0.014 }),
    seg([-W, Hh - 0.36, 0], [W, Hh - 0.36, 0], { w: 0.008, density: 0.6 }),
  ];
  [0, 1, 2].forEach((i) => prims.push({ dot: [-W + 0.28 + i * 0.24, Hh - 0.18, 0], r: 0.075, weight: 0.12 }));

  // Indented lines of "code", drawn as token bars.
  const indents = [0, 1, 2, 2, 1, 2, 3, 1, 0];
  indents.forEach((indent, line) => {
    const y = Hh - 0.68 - line * 0.25;
    let x = -W + 0.35 + indent * 0.32;
    const tokens = 1 + Math.floor(rand() * 4);
    for (let t = 0; t < tokens && x < W - 0.5; t++) {
      const len = Math.min(0.2 + rand() * 0.8, W - 0.35 - x);
      prims.push(seg([x, y, 0], [x + len, y, 0], { fill: 0.06, density: 1.3 }));
      x += len + 0.12;
    }
  });

  // Prompt and cursor on the last line.
  const py = -Hh + 0.32;
  prims.push(seg([-W + 0.35, py + 0.1, 0], [-W + 0.5, py, 0], { fill: 0.05, density: 2 }));
  prims.push(seg([-W + 0.5, py, 0], [-W + 0.35, py - 0.1, 0], { fill: 0.05, density: 2 }));
  prims.push(seg([-W + 0.66, py - 0.11, 0], [-W + 0.66, py + 0.11, 0], { fill: 0.13, density: 4 }));
  return prims;
}

function rackPrims() {
  const prims = [];
  const w = 0.55;
  const h = 1.75;
  const d = 0.6;
  [-1.6, 0, 1.6].forEach((cx) => {
    const c = [
      [cx - w, -h, -d],
      [cx + w, -h, -d],
      [cx + w, h, -d],
      [cx - w, h, -d],
      [cx - w, -h, d],
      [cx + w, -h, d],
      [cx + w, h, d],
      [cx - w, h, d],
    ];
    [
      [0, 1], [1, 2], [2, 3], [3, 0],
      [4, 5], [5, 6], [6, 7], [7, 4],
      [0, 4], [1, 5], [2, 6], [3, 7],
    ].forEach(([i, j]) => prims.push(seg(c[i], c[j], { w: 0.012, density: 1.4 })));

    // Front-panel units: a slot line, a drive bay and status LEDs.
    for (let u = 0; u < 9; u++) {
      const y = -h + 0.2 + u * 0.37;
      prims.push(seg([cx - w, y, d], [cx + w, y, d], { w: 0.006, density: 0.7 }));
      prims.push(seg([cx - w + 0.12, y + 0.17, d], [cx + 0.05, y + 0.17, d], { w: 0.02, density: 1.2 }));
      prims.push({ dot: [cx + w - 0.14, y + 0.17, d], r: 0.035, weight: 0.05, depth: 0.004 });
      prims.push({ dot: [cx + w - 0.26, y + 0.17, d], r: 0.035, weight: 0.05, depth: 0.004 });
    }
  });

  // Network cables arching between rack tops.
  [[-1.6, 0], [0, 1.6], [-1.6, 1.6]].forEach(([x0, x1], i) => {
    const lift = 0.35 + i * 0.25;
    const steps = 12;
    for (let s = 0; s < steps; s++) {
      const t0 = s / steps;
      const t1 = (s + 1) / steps;
      const point = (t) => [x0 + (x1 - x0) * t, h + Math.sin(Math.PI * t) * lift, 0];
      prims.push(seg(point(t0), point(t1), { w: 0.01, density: 0.9 }));
    }
  });
  return prims;
}

function codePrims() {
  const stroke = { fill: 0.1, density: 1 };
  return [
    seg([-2.9, 1.2, 0], [-4.1, 0, 0], stroke),
    seg([-4.1, 0, 0], [-2.9, -1.2, 0], stroke),
    seg([0.55, 1.45, 0], [-0.55, -1.45, 0], { fill: 0.06, density: 0.6 }),
    seg([2.9, 1.2, 0], [4.1, 0, 0], stroke),
    seg([4.1, 0, 0], [2.9, -1.2, 0], stroke),
  ];
}

function buildShapes(count) {
  const rand = mulberry32(1610);
  const gauss = () => {
    const u = rand() || 1e-6;
    return Math.sqrt(-2 * Math.log(u)) * Math.cos(2 * Math.PI * rand());
  };
  const shapes = Array.from({ length: SHAPE_COUNT }, () => new Float32Array(count * 3));
  const seeds = new Float32Array(count);

  const samplers = [
    makeSampler(chipPrims(rand), rand, gauss),
    makeSampler(terminalPrims(rand), rand, gauss),
    makeSampler(rackPrims(), rand, gauss),
    null,
    makeSampler(codePrims(), rand, gauss),
  ];

  for (let i = 0; i < count; i++) {
    seeds[i] = rand();
    samplers.forEach((sample, s) => {
      if (!sample) return;
      const [x, y, z] = sample();
      shapes[s][i * 3] = x;
      shapes[s][i * 3 + 1] = y;
      shapes[s][i * 3 + 2] = z;
    });

    // Bus: parameters only (position along lane, lane, jitter); the shader moves the packets.
    shapes[3][i * 3] = rand();
    shapes[3][i * 3 + 1] = Math.floor(rand() * 14);
    shapes[3][i * 3 + 2] = gauss() * 0.012;
  }

  return { shapes, seeds };
}

const vertexShader = /* glsl */ `
  attribute vec3 aChip;
  attribute vec3 aTerminal;
  attribute vec3 aRack;
  attribute vec3 aBus;
  attribute vec3 aCode;
  attribute float aSeed;

  uniform float uTime;
  uniform float uW[5];
  uniform float uScatter;
  uniform float uRackAngle;
  uniform float uSize;
  uniform float uPixelRatio;

  varying float vAlpha;
  varying float vSeed;

  vec3 rotY(vec3 p, float a) {
    float c = cos(a), s = sin(a);
    return vec3(c * p.x + s * p.z, p.y, -s * p.x + c * p.z);
  }

  void main() {
    // Data bus: 14 lanes of packets, alternate lanes flowing in opposite directions.
    float lane = aBus.y;
    float dir = mod(lane, 2.0) < 0.5 ? 1.0 : -1.0;
    float speed = 0.5 + fract(sin(lane * 12.9898) * 43758.5453) * 0.9;
    float packets = 22.0;
    float slot = floor(aBus.x * packets);
    float within = fract(aBus.x * packets) * 0.42;
    float bx = mod(slot / packets * 10.0 + within * 10.0 / packets + dir * uTime * speed, 10.0) - 5.0;
    vec3 bus = vec3(bx, aBus.z, (lane / 13.0 - 0.5) * 3.6);

    vec3 p = rotY(aChip, sin(uTime * 0.25) * 0.45) * uW[0]
           + rotY(aTerminal, sin(uTime * 0.2) * 0.22) * uW[1]
           + rotY(aRack, uTime * 0.05 + uRackAngle) * uW[2]
           + bus * uW[3]
           + rotY(aCode, sin(uTime * 0.3) * 0.3) * uW[4];

    vec3 dirOut = normalize(vec3(sin(aSeed * 91.7), cos(aSeed * 47.3), sin(aSeed * 13.1 + 1.3)));
    p += dirOut * uScatter * (0.6 + aSeed * 1.6);

    float t = uTime * 0.5 + aSeed * 6.2831;
    p += vec3(sin(t * 1.3 + p.y * 1.7), cos(t * 1.1 + p.x * 1.3), sin(t * 0.9 + p.z * 1.5)) * 0.012;

    vec4 mv = modelViewMatrix * vec4(p, 1.0);
    gl_Position = projectionMatrix * mv;

    float size = uSize * (0.45 + pow(aSeed, 3.0) * 1.6);
    gl_PointSize = size * uPixelRatio / -mv.z;

    float twinkle = 0.65 + 0.35 * sin(uTime * 1.4 + aSeed * 40.0);
    float edge = mix(1.0, smoothstep(5.0, 4.1, abs(bx)), uW[3]);
    vAlpha = twinkle * edge;
    vSeed = aSeed;
  }
`;

const fragmentShader = /* glsl */ `
  uniform float uOpacity;
  varying float vAlpha;
  varying float vSeed;

  void main() {
    float d = length(gl_PointCoord - 0.5);
    float a = pow(smoothstep(0.5, 0.0, d), 1.7) * vAlpha * uOpacity;
    if (a < 0.004) discard;
    vec3 amber = vec3(0.66, 0.43, 0.12);
    vec3 gold = vec3(0.89, 0.66, 0.27);
    vec3 bone = vec3(0.98, 0.93, 0.84);
    vec3 col = mix(amber, gold, smoothstep(0.0, 0.7, vSeed));
    col = mix(col, bone, smoothstep(0.82, 1.0, vSeed));
    gl_FragColor = vec4(col, a);
  }
`;

function ParticleField({ count, reducedMotion, compact }) {
  const group = useRef();
  const material = useRef();
  const weights = useRef([1, 0, 0, 0, 0]);
  const clock = useRef({ time: 0, rackAngle: 0, fade: 0 });

  const geometry = useMemo(() => {
    const { shapes, seeds } = buildShapes(count);
    const geo = new THREE.BufferGeometry();
    // `position` is only used for bounds; the shader reads the shape attributes.
    geo.setAttribute('position', new THREE.BufferAttribute(shapes[0], 3));
    ['aChip', 'aTerminal', 'aRack', 'aBus', 'aCode'].forEach((name, i) =>
      geo.setAttribute(name, new THREE.BufferAttribute(shapes[i], 3)),
    );
    geo.setAttribute('aSeed', new THREE.BufferAttribute(seeds, 1));
    geo.boundingSphere = new THREE.Sphere(new THREE.Vector3(), 8);
    return geo;
  }, [count]);

  const uniforms = useMemo(
    () => ({
      uTime: { value: 0 },
      uW: { value: [1, 0, 0, 0, 0] },
      uScatter: { value: 0 },
      uRackAngle: { value: 0 },
      uSize: { value: compact ? 26 : 34 },
      uPixelRatio: { value: 1 },
      uOpacity: { value: 0 },
    }),
    [compact],
  );

  useEffect(() => () => geometry.dispose(), [geometry]);

  useFrame((state, delta) => {
    const dt = Math.min(delta, 0.05);
    const c = clock.current;
    if (!reducedMotion) c.time += dt;
    c.fade = Math.min(1, c.fade + dt * 0.6);

    const w = weights.current;
    const k = reducedMotion ? 1 : 1 - Math.exp(-dt * 2.4);
    let sum = 0;
    for (let i = 0; i < SHAPE_COUNT; i++) {
      w[i] += ((i === sceneState.shape ? 1 : 0) - w[i]) * k;
      sum += w[i];
    }
    const norm = w.map((v) => v / sum);
    const peak = Math.max(...norm);

    const targetAngle = sceneState.project * 0.6;
    c.rackAngle += (targetAngle - c.rackAngle) * (reducedMotion ? 1 : 1 - Math.exp(-dt * 1.5));

    const u = material.current.uniforms;
    u.uTime.value = c.time;
    u.uW.value = norm;
    u.uScatter.value = reducedMotion ? 0 : (1 - peak) * 1.4;
    u.uRackAngle.value = c.rackAngle;
    u.uPixelRatio.value = state.gl.getPixelRatio();

    const blended = { x: 0, y: 0, z: 0, scale: 0, compactScale: 0, rotX: 0, rotZ: 0, opacity: 0 };
    LAYOUT.forEach((layout, i) => {
      Object.keys(blended).forEach((key) => {
        const value = key === 'compactScale' ? layout.compactScale ?? layout.scale * 0.72 : layout[key];
        blended[key] += value * norm[i];
      });
    });
    // On small screens every section's text sits over the cloud, so only the hero stays bright.
    const compactDim = norm[0] * 0.6 + (1 - norm[0]) * 0.3;
    u.uOpacity.value = blended.opacity * c.fade * (compact ? compactDim : 0.85);

    const g = group.current;
    const { x: px, y: py } = sceneState.pointer;
    g.position.set(compact ? 0 : blended.x, blended.y + (compact ? 0.35 * norm[0] : 0), blended.z);
    g.scale.setScalar(compact ? blended.compactScale : blended.scale);
    const ease = 1 - Math.exp(-dt * 3);
    g.rotation.x += (blended.rotX - py * 0.18 - g.rotation.x) * ease;
    g.rotation.y += (px * 0.28 - g.rotation.y) * ease;
    g.rotation.z += (blended.rotZ - g.rotation.z) * ease;
  });

  return (
    <group ref={group}>
      <points geometry={geometry} frustumCulled={false}>
        <shaderMaterial
          ref={material}
          vertexShader={vertexShader}
          fragmentShader={fragmentShader}
          uniforms={uniforms}
          transparent
          depthWrite={false}
          blending={THREE.AdditiveBlending}
        />
      </points>
    </group>
  );
}

function hasWebGL() {
  try {
    const canvas = document.createElement('canvas');
    return Boolean(canvas.getContext('webgl2') || canvas.getContext('webgl'));
  } catch {
    return false;
  }
}

export default function Scene() {
  const [env, setEnv] = useState(null);

  useEffect(() => {
    if (!hasWebGL()) return undefined;
    const motionQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    const update = () =>
      setEnv({
        compact: window.innerWidth < 768,
        reducedMotion: motionQuery.matches,
      });
    update();
    motionQuery.addEventListener('change', update);
    window.addEventListener('resize', update);

    const onPointer = (e) => {
      sceneState.pointer.x = (e.clientX / window.innerWidth - 0.5) * 2;
      sceneState.pointer.y = (e.clientY / window.innerHeight - 0.5) * 2;
    };
    window.addEventListener('pointermove', onPointer, { passive: true });

    return () => {
      motionQuery.removeEventListener('change', update);
      window.removeEventListener('resize', update);
      window.removeEventListener('pointermove', onPointer);
    };
  }, []);

  if (!env) return null;

  return (
    <div id="scene" aria-hidden="true">
      <Canvas
        dpr={[1, 1.75]}
        camera={{ position: [0, 0, 8], fov: 45, near: 0.1, far: 50 }}
        gl={{ antialias: false, alpha: true, powerPreference: 'high-performance' }}
      >
        <ParticleField
          count={env.compact ? 6000 : 12000}
          compact={env.compact}
          reducedMotion={env.reducedMotion}
        />
      </Canvas>
    </div>
  );
}
