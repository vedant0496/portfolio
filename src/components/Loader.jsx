'use client';

import { useEffect, useRef, useState } from 'react';
import { AnimatePresence, animate, motion } from 'framer-motion';

const SEEN_KEY = 'vk-intro-seen';

export default function Loader({ onDone }) {
  const [progress, setProgress] = useState(0);
  const [visible, setVisible] = useState(true);
  const onDoneRef = useRef(onDone);
  onDoneRef.current = onDone;

  useEffect(() => {
    const finish = () => {
      setVisible(false);
      onDoneRef.current();
    };

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let seen = false;
    try {
      seen = sessionStorage.getItem(SEEN_KEY) === '1';
    } catch {
      // Storage can be blocked; just play the intro.
    }

    if (reduceMotion || seen) {
      finish();
      return undefined;
    }

    const controls = animate(0, 100, {
      duration: 1.7,
      ease: [0.65, 0, 0.35, 1],
      onUpdate: (v) => setProgress(Math.round(v)),
      onComplete: () => {
        try {
          sessionStorage.setItem(SEEN_KEY, '1');
        } catch {
          // Ignore blocked storage.
        }
        finish();
      },
    });
    return () => controls.stop();
  }, []);

  return (
    <>
      <noscript>
        <style>{'.vk-loader{display:none!important}'}</style>
      </noscript>
      <AnimatePresence>
        {visible && (
          <motion.div
            key="loader"
            aria-hidden="true"
            className="vk-loader fixed inset-0 z-[100] flex flex-col justify-between bg-ink px-5 py-6 md:px-10 md:py-8"
            exit={{ clipPath: 'inset(0% 0% 100% 0%)' }}
            initial={{ clipPath: 'inset(0% 0% 0% 0%)' }}
            transition={{ duration: 1, ease: [0.76, 0, 0.24, 1] }}
          >
            <div className="label flex justify-between text-muted">
              <span>Vedant Kaushik</span>
              <span>Portfolio · {new Date().getFullYear()}</span>
            </div>

            <p className="text-center text-2xl font-medium tracking-[-0.04em] text-bone md:text-3xl">
              Vedant Kaushik<span className="text-gold">.</span>
            </p>

            <div>
              <div className="label flex items-end justify-between text-muted">
                <span>Initialising agents</span>
                <span className="font-mono text-4xl tabular-nums tracking-[-0.04em] text-bone md:text-6xl">
                  {String(progress).padStart(3, '0')}
                </span>
              </div>
              <div className="mt-4 h-px w-full bg-line">
                <div className="h-px bg-gold" style={{ width: `${progress}%` }} />
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
