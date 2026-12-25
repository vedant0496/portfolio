'use client';

import { useState } from 'react';
import dynamic from 'next/dynamic';
import { MotionConfig } from 'framer-motion';
import Loader from '@/components/Loader';
import SmoothScroll from '@/components/SmoothScroll';
import Nav from '@/components/Nav';
import Hero from '@/components/sections/Hero';
import About from '@/components/sections/About';
import Projects from '@/components/sections/Projects';
import Experience from '@/components/sections/Experience';
import Footer from '@/components/sections/Footer';

// Three.js needs browser APIs, so the scene is client-only.
const Scene = dynamic(() => import('@/components/3d/Scene'), { ssr: false, loading: () => null });

export default function Home() {
  const [ready, setReady] = useState(false);

  return (
    <MotionConfig reducedMotion="user">
      <Loader onDone={() => setReady(true)} />
      <SmoothScroll />
      <Scene />
      <div className="atmosphere" aria-hidden="true" />

      <Nav ready={ready} />
      <main className="relative z-10">
        <Hero ready={ready} />
        <About />
        <Projects />
        <Experience />
      </main>
      <Footer />
    </MotionConfig>
  );
}
