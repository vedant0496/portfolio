'use client';

import { useRef } from 'react';
import { motion, useScroll, useTransform } from 'framer-motion';
import RevealLines from '@/components/ui/RevealLines';
import Em from '@/components/ui/Em';
import Label from '@/components/ui/Label';
import { useSceneSection } from '@/hooks/useSceneSection';
import { SHAPES } from '@/lib/scene-state';
import { projects } from '@/data/portfolio';

const EASE = [0.16, 1, 0.3, 1];
const pad = (n) => String(n).padStart(2, '0');

function SpecCard({ project, number }) {
  const [headline] = project.metrics;
  return (
    <div className="overflow-hidden rounded-[4px] bg-bone text-ink shadow-[0_50px_120px_-30px_rgba(0,0,0,0.9)]">
      <div className="flex items-center justify-between border-b border-ink/10 px-5 py-3 font-mono text-[10px] uppercase tracking-label text-ink/55">
        <span>
          Fig. {number} — {project.slug}
        </span>
        <span>Flow</span>
      </div>

      <div className="relative px-5 py-4">
        <div className="absolute bottom-9 left-[2.05rem] top-9 w-px bg-ink/15" aria-hidden="true">
          <span className="animate-signal absolute -left-[3px] h-[7px] w-[7px] rounded-full bg-gold-deep shadow-[0_0_12px_rgba(168,116,28,0.8)]" />
        </div>
        <ol>
          {project.flow.map((item, i) => (
            <li key={item.step} className="relative grid grid-cols-[1.75rem_1fr] items-baseline gap-3 py-2">
              <span className="relative z-10 bg-bone py-1 font-mono text-[10px] text-ink/45">{pad(i + 1)}</span>
              <div>
                <p className="flex items-center gap-2 text-[1.1rem] font-medium leading-tight tracking-[-0.02em]">
                  {item.step}
                  {item.planned && (
                    <span className="rounded-sm border border-ink/25 px-1.5 py-px font-mono text-[9px] uppercase tracking-label text-ink/50">
                      Planned
                    </span>
                  )}
                </p>
                <p className="mt-0.5 font-mono text-[11px] leading-snug text-ink/55">{item.detail}</p>
              </div>
            </li>
          ))}
        </ol>
      </div>

      <div className="flex items-end justify-between gap-4 border-t border-ink/10 bg-ink/[0.035] px-5 py-4">
        <span className="text-[2.1rem] font-medium leading-none tracking-[-0.05em]">{headline.value}</span>
        <span className="max-w-[20ch] text-right font-mono text-[10px] uppercase leading-snug tracking-label text-ink/55">
          {headline.label}
        </span>
      </div>
    </div>
  );
}

function ProjectChapter({ project, index }) {
  const ref = useRef(null);
  useSceneSection(ref, SHAPES.racks, { id: 'work', project: index });

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start end', 'end start'] });
  const titleX = useTransform(scrollYProgress, [0, 1], ['3%', '-5%']);
  const cardRotate = useTransform(scrollYProgress, [0.05, 0.45, 1], [18, 0, -10]);
  const cardY = useTransform(scrollYProgress, [0, 1], [90, -90]);
  const progress = useTransform(scrollYProgress, [0.2, 0.8], [0, 1]);

  const number = pad(index + 1);
  const secondary = project.metrics[1];

  return (
    <article
      id={project.slug}
      ref={ref}
      aria-labelledby={`${project.slug}-title`}
      className="relative flex min-h-screen flex-col justify-center px-5 py-24 md:px-10 md:py-32"
    >
      <div className="label grid grid-cols-12 items-center gap-x-4 text-muted">
        <div className="col-span-7 flex items-center gap-4 md:col-span-6">
          <span className="whitespace-nowrap">
            <span className="text-gold">{number}</span> / {pad(projects.length)}
          </span>
          <span className="relative hidden h-px flex-1 bg-line md:block">
            <motion.span className="absolute inset-0 origin-left bg-gold" style={{ scaleX: progress }} />
          </span>
        </div>
        <span className="col-span-5 text-right md:col-span-4 md:text-left">{project.kind}</span>
        <span className="hidden text-right md:col-span-2 md:block">{project.period}</span>
      </div>

      <div className="relative mt-10 md:mt-14 md:flex md:min-h-[33rem] md:items-center" style={{ perspective: 1400 }}>
        <motion.div style={{ x: titleX }}>
          <RevealLines
            as="h3"
            id={`${project.slug}-title`}
            className="text-[clamp(3.2rem,9.6vw,10rem)] font-medium leading-[0.84] tracking-tightest text-bone"
            lines={project.title}
          />
        </motion.div>

        <div className="relative z-10 mt-10 w-full max-w-[440px] md:absolute md:right-[2vw] md:top-1/2 md:mt-0 md:w-[400px] md:-translate-y-1/2 lg:w-[440px]">
          <motion.div
            style={{ rotateX: cardRotate, y: cardY, transformOrigin: '50% 100%' }}
            initial={{ opacity: 0 }}
            whileInView={{ opacity: 1 }}
            viewport={{ once: true, margin: '0px 0px -15% 0px' }}
            transition={{ duration: 1.2, ease: EASE }}
          >
            <SpecCard project={project} number={number} />
          </motion.div>
        </div>
      </div>

      <motion.div
        className="mt-14 grid grid-cols-12 gap-x-4 gap-y-10 md:mt-20"
        initial={{ opacity: 0, y: 24 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, margin: '0px 0px -10% 0px' }}
        transition={{ duration: 1, ease: EASE }}
      >
        <p className="col-span-12 max-w-[52ch] text-lg leading-relaxed text-bone/75 md:col-span-5">
          {project.summary}
        </p>

        <div className="col-span-12 md:col-span-6 md:col-start-7">
          {secondary && (
            <div className="border-t hairline pt-5">
              <p className="text-[clamp(2.5rem,4.5vw,4rem)] font-medium leading-none tracking-[-0.05em] text-bone">
                {secondary.value}
              </p>
              <p className="label mt-3 text-muted">{secondary.label}</p>
            </div>
          )}
          <ul className="mt-8 flex flex-wrap gap-2" aria-label="Stack">
            {project.tags.map((tag) => (
              <li key={tag} className="label rounded-full border hairline px-3 py-1 text-bone/70">
                {tag}
              </li>
            ))}
          </ul>
          {project.link && (
            <a
              href={project.link.href}
              target="_blank"
              rel="noopener noreferrer"
              className="label link-sweep mt-8 inline-block text-gold"
            >
              {project.link.label} ↗
            </a>
          )}
        </div>
      </motion.div>
    </article>
  );
}

export default function Projects() {
  const ref = useRef(null);
  useSceneSection(ref, SHAPES.racks, { id: 'work', project: 0 });

  return (
    <section id="work" aria-labelledby="work-title" className="relative">
      <div ref={ref} className="px-5 pb-16 pt-32 md:px-10 md:pt-40">
        <div className="grid grid-cols-12 gap-x-4 gap-y-10">
          <div className="col-span-12 md:col-span-7">
            <Label n="03">Selected work</Label>
            <RevealLines
              id="work-title"
              className="mt-6 text-[clamp(2.75rem,6.4vw,6.5rem)] font-medium leading-[0.94] tracking-[-0.05em]"
              lines={[
                <>Systems that</>,
                <>
                  <Em>reason</Em> about
                </>,
                <>other systems.</>,
              ]}
            />
          </div>
          <p className="col-span-12 max-w-[40ch] self-end text-lg leading-relaxed text-bone/65 md:col-span-4 md:col-start-9">
            Seven projects, from an open-source incident engine to agent platforms running in production at
            Ciena.
          </p>
        </div>

        <ol className="mt-20 border-t hairline">
          {projects.map((project, i) => (
            <li key={project.slug}>
              <a
                href={`#${project.slug}`}
                className="group grid grid-cols-12 items-baseline gap-x-4 border-b hairline py-5 transition-colors duration-500 hover:text-gold md:py-6"
              >
                <span className="label col-span-2 text-muted md:col-span-1">{pad(i + 1)}</span>
                <span className="col-span-10 text-[clamp(1.35rem,2.6vw,2.5rem)] font-medium leading-tight tracking-[-0.035em] transition-transform duration-700 ease-expo group-hover:translate-x-3 md:col-span-6">
                  {project.title.join(' ')}
                </span>
                <span className="label col-span-10 col-start-3 text-muted md:col-span-4 md:col-start-auto">
                  {project.kind}
                </span>
                <span
                  aria-hidden="true"
                  className="hidden text-right text-xl transition-transform duration-700 ease-expo group-hover:translate-x-1 md:col-span-1 md:block"
                >
                  →
                </span>
              </a>
            </li>
          ))}
        </ol>
      </div>

      {projects.map((project, i) => (
        <ProjectChapter key={project.slug} project={project} index={i} />
      ))}
    </section>
  );
}
