'use client';

import React, { useEffect, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Navbar } from './layout/Navbar';
import { Footer } from './layout/Footer';
import { FloatingActions } from './layout/FloatingActions';
import { HeroSection } from './hero/HeroSection';
import { AboutTeacherSection } from './sections/AboutTeacherSection';
import { ClassesSection } from './sections/ClassesSection';
import { GallerySection } from './sections/GallerySection';
import { AboutAcademySection } from './sections/AboutAcademySection';
import { BranchesSection } from './sections/BranchesSection';
import { ContactSection } from './sections/ContactSection';

gsap.registerPlugin(ScrollTrigger);

export function AcademyLanding() {
  const [prefilledClass, setPrefilledClass] = useState('');

  useEffect(() => {
    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return;

    const ctx = gsap.context(() => {
      gsap.utils.toArray<HTMLElement>('.stage-spotlight-divider').forEach((divider) => {
        gsap.fromTo(
          divider,
          { scaleX: 0.2, opacity: 0.2 },
          {
            scaleX: 1,
            opacity: 1,
            duration: 0.8,
            ease: 'power2.out',
            scrollTrigger: {
              trigger: divider,
              start: 'top 90%',
              once: true,
            },
          }
        );
      });
    });

    return () => ctx.revert();
  }, []);

  function handleEnquireClass(classTitle: string) {
    setPrefilledClass(classTitle);
    const contactEl = document.getElementById('contact');
    contactEl?.scrollIntoView({ behavior: 'smooth' });
  }

  return (
    <div className="min-h-screen flex flex-col bg-stage-bg text-stage-ivory">
      <Navbar />

      <main className="flex-1">
        {/* Page 1: Home (3D Cinematic Hero) */}
        <HeroSection />
        <div className="stage-spotlight-divider" />

        {/* Page 2: About the Teacher */}
        <AboutTeacherSection />
        <div className="stage-spotlight-divider" />

        {/* Page 3: Types of Classes (Bharatanatyam, Kuchipudi, Kathakali) */}
        <ClassesSection onEnquireClass={handleEnquireClass} />
        <div className="stage-spotlight-divider" />

        {/* Page 4: Gallery (Performances) */}
        <GallerySection />
        <div className="stage-spotlight-divider" />

        {/* Page 5: About the Academy */}
        <AboutAcademySection />
        <div className="stage-spotlight-divider" />

        {/* Page 6: Branches (Chintalapudi, Jangareddygudem, Koyyalagudem) */}
        <BranchesSection />
        <div className="stage-spotlight-divider" />

        {/* Page 7: Contact & Admission Form */}
        <ContactSection prefilledClass={prefilledClass} />
      </main>

      <Footer />
      <FloatingActions />
    </div>
  );
}
