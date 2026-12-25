'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import RevealLines from '@/components/ui/RevealLines';
import Em from '@/components/ui/Em';
import { useSceneSection } from '@/hooks/useSceneSection';
import { SHAPES } from '@/lib/scene-state';
import { profile } from '@/data/portfolio';

const EASE = [0.16, 1, 0.3, 1];
const WORDS = ['Vedant', 'Kaushik'];

function Wordmark({ play }) {
  let index = 0;
  return (
    <h1
      aria-label={profile.name}
      className="-ml-[0.05em] select-none whitespace-nowrap font-semibold leading-[0.8] tracking-tightest text-bone text-[27vw] md:text-[15.3vw]"
    >
      {WORDS.map((word, w) => (
        <span key={word} aria-hidden="true" className="block md:inline">
          {w > 0 && <span className="hidden md:inline"> </span>}
          <span className="inline-block overflow-hidden pb-[0.1em] align-bottom">
            {word.split('').map((char, c) => {
              const delay = 0.15 + index++ * 0.035;
              return (
                <motion.span
                  key={`${word}-${c}`}
                  className="inline-block"
                  initial={{ y: '110%' }}
                  animate={{ y: play ? '0%' : '110%' }}
                  transition={{ duration: 1.2, ease: EASE, delay }}
                >
                  {char}
                </motion.span>
              );
            })}
          </span>
        </span>
      ))}
    </h1>
  );
}

export default function Hero({ ready }) {
  const ref = useRef(null);
  useSceneSection(ref, SHAPES.chip, { id: 'hero' });

  const fade = (delay) => ({
    initial: { opacity: 0 },
    animate: { opacity: ready ? 1 : 0 },
    transition: { duration: 1.2, delay },
  });

  return (
    <section
      id="top"
      ref={ref}
      className="relative flex min-h-[100svh] flex-col justify-end px-5 pb-6 pt-36 md:px-10 md:pb-8"
    >
      <div className="mb-[5vh] grid grid-cols-12 gap-x-4 gap-y-5 md:mb-[7vh]">
        <motion.p className="label col-span-12 text-muted md:col-span-3" {...fade(0.4)}>
          <span className="text-gold">(01)</span> Agents + backend
        </motion.p>
        <RevealLines
          as="p"
          play={ready}
          delay={0.35}
          className="col-span-12 text-[clamp(1.55rem,3vw,3rem)] font-normal leading-[1.08] tracking-[-0.035em] text-bone md:col-span-7 md:col-start-6"
          lines={[
            <>
              I build AI agents that <Em>debug,</Em>
            </>,
            <>
              <Em>triage and fix</Em> real systems,
            </>,
            <>and the backends they run on.</>,
          ]}
        />
      </div>

      <Wordmark play={ready} />

      <motion.div className="label mt-6 grid grid-cols-12 gap-x-4 text-muted md:mt-8" {...fade(0.9)}>
        <span className="col-span-6 md:col-span-3">{profile.location}</span>
        <a href="#about" className="hidden transition-colors hover:text-bone md:col-span-5 md:block">
          Scroll to explore ↓
        </a>
        <span className="col-span-6 flex items-center justify-end gap-2.5 md:col-span-4">
          <span className="animate-pulse-dot h-1.5 w-1.5 rounded-full bg-gold" />
          Building at Ciena
        </span>
      </motion.div>
    </section>
  );
}
