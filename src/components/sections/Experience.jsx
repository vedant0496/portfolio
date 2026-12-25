'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import RevealLines from '@/components/ui/RevealLines';
import Em from '@/components/ui/Em';
import Label from '@/components/ui/Label';
import { useSceneSection } from '@/hooks/useSceneSection';
import { SHAPES } from '@/lib/scene-state';
import { stack, timeline } from '@/data/portfolio';

function Marquee({ items, reverse = false, outline = false, decorative = false }) {
  const row = (hidden) => (
    <ul aria-hidden={hidden || undefined} className="flex shrink-0 items-center">
      {items.map((item) => (
        <li key={item} className="flex items-center">
          <span className={outline ? 'text-outline font-serif italic' : ''}>{item}</span>
          <span aria-hidden="true" className="mx-[0.35em] text-[0.4em] text-gold">
            ✳
          </span>
        </li>
      ))}
    </ul>
  );

  return (
    <div className="overflow-hidden">
      <div
        className="animate-marquee flex w-max"
        style={{ animationDirection: reverse ? 'reverse' : 'normal', '--marquee-duration': '55s' }}
      >
        {row(decorative)}
        {row(true)}
      </div>
    </div>
  );
}

export default function Experience() {
  const ref = useRef(null);
  useSceneSection(ref, SHAPES.bus, { id: 'path' });

  return (
    <section id="path" ref={ref} aria-labelledby="path-title" className="relative pb-24 pt-32 md:pt-40">
      <div className="px-5 md:px-10">
        <Label n="04">Path</Label>
        <RevealLines
          id="path-title"
          className="mt-6 text-[clamp(2.75rem,6.4vw,6.5rem)] font-medium leading-[0.94] tracking-[-0.05em]"
          lines={[<>Six years,</>, <Em>three chapters.</Em>]}
        />

        <ol className="mt-20 border-t hairline">
          {timeline.map((item, i) => (
            <motion.li
              key={item.period}
              className="grid grid-cols-12 gap-x-4 gap-y-4 border-b hairline py-10 md:py-12"
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '0px 0px -10% 0px' }}
              transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: i * 0.05 }}
            >
              <p className="label col-span-12 text-gold md:col-span-2">{item.period}</p>
              <div className="col-span-12 md:col-span-4">
                <h3 className="text-[clamp(1.7rem,2.8vw,2.6rem)] font-medium leading-[1.05] tracking-[-0.035em]">
                  {item.role}
                </h3>
                <p className="label mt-3 text-muted">
                  {item.company} · {item.track}
                </p>
              </div>
              <p className="col-span-12 max-w-[56ch] leading-relaxed text-bone/70 md:col-span-4">
                {item.description}
              </p>
              <ul className="label col-span-12 flex flex-wrap gap-x-4 text-muted md:col-span-2 md:block md:text-right">
                {item.focus.map((f) => (
                  <li key={f}>{f}</li>
                ))}
              </ul>
            </motion.li>
          ))}
        </ol>
      </div>

      <div className="mt-28 select-none text-[clamp(3rem,9vw,9rem)] font-medium leading-[1.05] tracking-[-0.05em] text-bone">
        <h3 className="sr-only">Stack</h3>
        <Marquee items={stack} />
        <Marquee items={[...stack].reverse()} reverse outline decorative />
      </div>
    </section>
  );
}
