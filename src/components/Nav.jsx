'use client';

import { useEffect, useState } from 'react';
import { motion } from 'framer-motion';
import { profile } from '@/data/portfolio';

const navLinks = [
  { label: 'Work', href: '#work' },
  { label: 'About', href: '#about' },
  { label: 'Path', href: '#path' },
  { label: 'Contact', href: '#contact' },
];

const github = profile.links.find((l) => l.label === 'GitHub');

export default function Nav({ ready }) {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > window.innerHeight * 0.5);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <motion.header
      className="fixed inset-x-0 top-0 z-50"
      initial={{ opacity: 0, y: -12 }}
      animate={ready ? { opacity: 1, y: 0 } : {}}
      transition={{ duration: 1, ease: [0.16, 1, 0.3, 1], delay: 0.5 }}
    >
      <div
        className={`pointer-events-none absolute inset-0 bg-gradient-to-b from-ink via-ink/85 to-transparent transition-opacity duration-700 ${
          scrolled ? 'opacity-100' : 'opacity-0'
        }`}
      />
      <div className="label relative grid grid-cols-12 gap-x-4 px-5 pb-10 pt-5 md:px-10 md:pt-7">
        <div className="col-span-5 md:col-span-3">
          <a href="#top" className="text-bone transition-colors hover:text-gold">
            {profile.name}
          </a>
          <p className="text-muted">{profile.role}</p>
        </div>

        <div className="col-span-7 md:col-span-5">
          <nav aria-label="Primary">
            <ul className="flex justify-end gap-4 md:justify-start md:gap-6">
              {navLinks.map((link) => (
                <li key={link.href}>
                  <a href={link.href} className="link-sweep text-bone hover:text-gold">
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>
          <p
            className={`mt-3 hidden max-w-[36ch] text-muted transition-opacity duration-500 md:block ${
              scrolled ? 'opacity-0' : 'opacity-100'
            }`}
          >
            Agents, retrieval and distributed systems for network operations.
          </p>
        </div>

        <div className="hidden text-right md:col-span-4 md:block">
          <a href={`mailto:${profile.email}`} className="link-sweep text-gold">
            Get in touch →
          </a>
          <p>
            <a
              href={github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted transition-colors hover:text-bone"
            >
              GitHub ↗
            </a>
          </p>
        </div>
      </div>
    </motion.header>
  );
}
