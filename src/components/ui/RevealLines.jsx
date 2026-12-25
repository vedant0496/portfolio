'use client';

import { motion } from 'framer-motion';

const EASE = [0.16, 1, 0.3, 1];

/**
 * Masks each line and slides it up into place.
 * Without `play` it animates on scroll into view; with `play` it waits for that flag.
 */
export default function RevealLines({ as: Tag = 'h2', lines, className = '', delay = 0, play, ...rest }) {
  const trigger =
    play === undefined
      ? { whileInView: { y: '0%' }, viewport: { once: true, margin: '0px 0px -12% 0px' } }
      : { animate: { y: play ? '0%' : '105%' } };

  return (
    <Tag className={className} {...rest}>
      {lines.map((line, i) => (
        <span key={i} className="-mb-[0.12em] block overflow-hidden pb-[0.12em] pr-[0.08em]">
          <motion.span
            className="block"
            initial={{ y: '105%' }}
            transition={{ duration: 1.15, ease: EASE, delay: delay + i * 0.09 }}
            {...trigger}
          >
            {line}
          </motion.span>
        </span>
      ))}
    </Tag>
  );
}
