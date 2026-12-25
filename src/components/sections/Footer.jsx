'use client';

import { useEffect, useRef, useState } from 'react';
import RevealLines from '@/components/ui/RevealLines';
import Em from '@/components/ui/Em';
import Label from '@/components/ui/Label';
import { useSceneSection } from '@/hooks/useSceneSection';
import { SHAPES, sceneState } from '@/lib/scene-state';
import { profile } from '@/data/portfolio';

const SECTION_COUNT = 5;

function formatDuration(totalSeconds) {
  const m = Math.floor(totalSeconds / 60);
  const s = totalSeconds % 60;
  return `${String(m).padStart(2, '0')}:${String(s).padStart(2, '0')}`;
}

function Telemetry() {
  const [data, setData] = useState({ px: 0, seconds: 0, seen: 0 });

  useEffect(() => {
    const start = performance.now();
    let distance = 0;
    let last = window.scrollY;
    const onScroll = () => {
      distance += Math.abs(window.scrollY - last);
      last = window.scrollY;
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    const timer = setInterval(() => {
      setData({
        px: Math.round(distance),
        seconds: Math.floor((performance.now() - start) / 1000),
        seen: sceneState.seen.size,
      });
    }, 500);
    return () => {
      window.removeEventListener('scroll', onScroll);
      clearInterval(timer);
    };
  }, []);

  const rows = [
    ['scroll.distance', `${data.px.toLocaleString('en-US')} px`],
    ['session.duration', formatDuration(data.seconds)],
    ['sections.seen', `${data.seen} / ${SECTION_COUNT}`],
    ['status', 'healthy'],
  ];

  return (
    <div className="label w-full max-w-3xl border hairline bg-ink/80 text-left text-muted backdrop-blur-md">
      <div className="flex justify-between border-b hairline px-4 py-2.5">
        <span className="text-bone">Session telemetry</span>
        <span>Stays in your browser</span>
      </div>
      <dl className="grid grid-cols-2 md:grid-cols-4">
        {rows.map(([key, value], i) => (
          <div key={key} className={`px-4 py-3 ${i % 2 ? 'border-l hairline' : ''} ${i === 2 ? 'md:border-l md:hairline' : ''} ${i < 2 ? 'border-b hairline md:border-b-0' : ''}`}>
            <dt>{key}</dt>
            <dd className="mt-1 flex items-center gap-2 tabular-nums text-bone">
              {key === 'status' && <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-gold" />}
              {value}
            </dd>
          </div>
        ))}
      </dl>
    </div>
  );
}

export default function Footer() {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  useSceneSection(ref, SHAPES.code, { id: 'contact' });

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  }

  return (
    <footer
      id="contact"
      ref={ref}
      className="relative z-10 flex min-h-screen flex-col px-5 pb-6 pt-32 md:px-10 md:pb-8"
    >
      <div className="flex flex-1 flex-col items-center justify-center text-center">
        <Label n="05">Contact</Label>
        <RevealLines
          className="mt-8 text-[clamp(3rem,9vw,9.5rem)] font-medium leading-[0.9] tracking-[-0.055em]"
          lines={[
            <>Let&apos;s build</>,
            <>
              something <Em>that</Em>
            </>,
            <Em>explains itself.</Em>,
          ]}
        />

        <a
          href={`mailto:${profile.email}`}
          className="link-sweep mt-14 text-[clamp(1.15rem,2.4vw,2.2rem)] tracking-[-0.03em] text-bone hover:text-gold"
        >
          {profile.email} ↗
        </a>

        <div className="label mt-6 flex flex-wrap items-center justify-center gap-x-6 gap-y-2 text-muted">
          <button type="button" onClick={copyEmail} className="label link-sweep hover:text-bone" aria-live="polite">
            {copied ? 'Copied ✓' : 'Copy email'}
          </button>
          {profile.links.map((link) => (
            <a
              key={link.label}
              href={link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="link-sweep hover:text-bone"
            >
              {link.label} ↗
            </a>
          ))}
        </div>

        <div className="mt-20 flex w-full justify-center">
          <Telemetry />
        </div>
      </div>

      <div className="label mt-16 grid grid-cols-12 gap-x-4 border-t hairline pt-5 text-muted">
        <span className="col-span-6 md:col-span-3">
          © {new Date().getFullYear()} {profile.name}
        </span>
        <span className="hidden md:col-span-5 md:block">{profile.location}</span>
        <a href="#top" className="col-span-6 text-right transition-colors hover:text-bone md:col-span-4">
          Back to top ↑
        </a>
      </div>
    </footer>
  );
}
