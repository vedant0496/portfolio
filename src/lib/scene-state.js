// Mutable state shared between DOM sections and the WebGL loop.
// Kept outside React so scroll updates never trigger re-renders.
export const SHAPES = { chip: 0, terminal: 1, racks: 2, bus: 3, code: 4 };

export const sceneState = {
  shape: SHAPES.chip,
  project: 0,
  pointer: { x: 0, y: 0 },
  seen: new Set(),
};
