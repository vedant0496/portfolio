'use client';

import { useRef } from 'react';
import { motion } from 'framer-motion';
import RevealLines from '@/components/ui/RevealLines';
import Em from '@/components/ui/Em';
import Label from '@/components/ui/Label';
import CountUp from '@/components/ui/CountUp';
import { useSceneSection } from '@/hooks/useSceneSection';
import { SHAPES } from '@/lib/scene-state';
import { stats } from '@/data/portfolio';

export default function About() {
  const ref = useRef(null);
  useSceneSection(ref, SHAPES.terminal, { id: 'about' });

  return (
    <section id="about" ref={ref} className="relative flex min-h-screen items-center px-5 py-32 md:px-10">
      <div className="grid w-full grid-cols-12 gap-x-4">
        <div className="col-span-12 md:col-span-8 lg:col-span-6">
          <Label n="02">Signal</Label>
          <RevealLines
            className="mt-6 text-[clamp(2.75rem,6.4vw,6.5rem)] font-medium leading-[0.94] tracking-[-0.05em]"
            lines={[
              <>From backend</>,
              <>systems to</>,
              <Em>autonomous agents.</Em>,
            ]}
          />
          <motion.p
            className="mt-10 max-w-[50ch] text-lg leading-relaxed text-bone/70"
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: '0px 0px -10% 0px' }}
            transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.2 }}
          >
            Six years of Python services, Kafka pipelines and Kubernetes platforms for telecom
            networks. For the last two I&apos;ve been putting LLM agents on top of them: retrieval
            over runbooks, MCP tools that ask before they write, and evaluation that catches
            failures before production does.
          </motion.p>
        </div>

        <dl className="col-span-12 mt-24 grid grid-cols-2 gap-y-12 border-t hairline md:grid-cols-4">
          {stats.map((stat, i) => (
            <div
              key={stat.label}
              className={`flex flex-col-reverse justify-end pt-6 pr-4 ${
                i % 2 ? 'border-l hairline pl-4 md:pl-6' : 'md:pl-6'
              } ${i === 2 ? 'md:border-l md:hairline' : ''} ${i === 0 ? 'md:!pl-0' : ''}`}
            >
              <dt className="label mt-4 max-w-[24ch] text-muted">{stat.label}</dt>
              <dd className="text-[clamp(3rem,6.5vw,6rem)] font-medium leading-none tracking-[-0.06em] text-bone">
                <CountUp value={stat.value} prefix={stat.prefix} suffix={stat.suffix} />
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
