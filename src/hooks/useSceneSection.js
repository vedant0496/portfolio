'use client';

import { useEffect } from 'react';
import { sceneState } from '@/lib/scene-state';

/** Switches the background particle shape while `ref` crosses the middle of the viewport. */
export function useSceneSection(ref, shape, { id, project } = {}) {
  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        sceneState.shape = shape;
        if (project !== undefined) sceneState.project = project;
        if (id) sceneState.seen.add(id);
      },
      { rootMargin: '-49% 0px -49% 0px' },
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, [ref, shape, id, project]);
}
