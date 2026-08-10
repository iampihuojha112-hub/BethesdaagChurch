'use client';
import React, { useEffect, useRef, useState } from 'react';
import Link from 'next/link';
import AppImage from '@/components/ui/AppImage';

export default function HeroSection() {
  const heroRef = useRef<HTMLElement>(null);
  const [mounted, setMounted] = useState(false);

  useEffect(() => {
    setMounted(true);
  }, []);

  useEffect(() => {
    const handleMouseMove = (e: MouseEvent) => {
      if (!heroRef.current) return;
      const { clientX, clientY } = e;
      const { innerWidth, innerHeight } = window;
      const mx = (clientX / innerWidth - 0.5) * 14;
      const my = (clientY / innerHeight - 0.5) * 14;
      const shapes = heroRef.current.querySelectorAll<HTMLElement>('.floating-shape');
      shapes.forEach((el, i) => {
        const factor = (i + 1) * 0.35;
        el.style.transform = `translate(${mx * factor}px, ${my * factor}px)`;
      });
    };
    window.addEventListener('mousemove', handleMouseMove);
    return () => window.removeEventListener('mousemove', handleMouseMove);
  }, []);

  const languages = ['Kannada', 'Tamil', 'Malayalam', 'English', 'Telugu', 'Hindi'];

  return (
    <section
      ref={heroRef}
      className="relative min-h-screen flex items-center justify-center overflow-hidden"
      aria-label="Hero — Bethesda AG Church">

      {/* Full-screen background image */}
      <div className="absolute inset-0 z-0">
        <AppImage
          src="/assets/images/2b0e5efbaafdcfb9412d220c40b82082-1785901305129.png"
          alt="Worshippers with raised hands in warm atmospheric light during Sunday worship service at Bethesda AG Church"
          fill
          priority
          className="object-cover object-center"
          sizes="100vw" />

        {/* Soft gradient overlay — royal blue with warmth */}
        <div className="absolute inset-0" style={{
          background: 'linear-gradient(180deg, rgba(17,43,82,0.6) 0%, rgba(27,58,107,0.4) 35%, rgba(17,43,82,0.55) 70%, rgba(11,28,52,0.8) 100%)'
        }} />

        {/* Warm gold tint for spiritual warmth */}
        <div className="absolute inset-0 bg-amber-900/10 mix-blend-overlay" />
      </div>

      {/* Floating decorative shapes */}
      <div className="absolute inset-0 z-[1] pointer-events-none overflow-hidden">
        <div className="floating-shape absolute top-28 left-10 opacity-[0.08] animate-cross-float">
          <svg width="64" height="64" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect x="20" y="4" width="8" height="40" rx="2" fill="#D4A853" />
            <rect x="4" y="18" width="40" height="8" rx="2" fill="#D4A853" />
          </svg>
        </div>
        <div className="floating-shape absolute top-1/3 right-16 opacity-[0.06] animate-float-slower" style={{ animationDelay: '2s' }}>
          <svg width="48" height="48" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect x="20" y="4" width="8" height="40" rx="2" fill="#D4A853" />
            <rect x="4" y="18" width="40" height="8" rx="2" fill="#D4A853" />
          </svg>
        </div>
        <div className="floating-shape absolute bottom-1/4 left-1/4 opacity-[0.05] animate-float-slow" style={{ animationDelay: '4s' }}>
          <svg width="36" height="36" viewBox="0 0 48 48" fill="none" aria-hidden="true">
            <rect x="20" y="4" width="8" height="40" rx="2" fill="#ffffff" />
            <rect x="4" y="18" width="40" height="8" rx="2" fill="#ffffff" />
          </svg>
        </div>
      </div>

      {/* Main content — centered */}
      <div className="relative z-10 flex flex-col items-center text-center px-6 sm:px-10 lg:px-16 py-32 lg:py-40 max-w-5xl mx-auto">

        {/* Eyebrow */}
        <div
          className={`mb-6 inline-flex items-center gap-3 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '100ms' }}>
          <span className="w-10 h-px bg-church-gold/60" />
          <span className="text-church-gold text-xs font-semibold tracking-[0.25em] uppercase">Bengaluru, India</span>
          <span className="w-10 h-px bg-church-gold/60" />
        </div>

        {/* Main headline */}
        <h1
          className={`font-display font-bold text-white leading-[1.08] mb-6 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'}`}
          style={{ fontSize: 'clamp(2.6rem, 7vw, 5.5rem)', transitionDelay: '200ms' }}>
          Loving God.<br />
          Loving People.<br />
          <span className="text-gradient-gold">Changing Lives.</span>
        </h1>

        {/* Divider */}
        <div
          className={`flex items-center gap-3 mb-6 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '300ms' }}>
          <div className="w-12 h-0.5 bg-church-gold/50" />
          <svg width="16" height="16" viewBox="0 0 48 48" fill="none" aria-hidden="true" className="opacity-60">
            <rect x="20" y="4" width="8" height="40" rx="2" fill="#D4A853" />
            <rect x="4" y="18" width="40" height="8" rx="2" fill="#D4A853" />
          </svg>
          <div className="w-12 h-0.5 bg-church-gold/50" />
        </div>

        {/* Mission subhead */}
        <p
          className={`text-white/80 text-base sm:text-lg leading-relaxed max-w-2xl mb-10 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '350ms' }}>
          A church family where Christ&apos;s love is lived out, experienced, and shared — every single day.
        </p>

        {/* CTAs */}
        <div
          className={`flex flex-wrap justify-center gap-4 mb-12 transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '450ms' }}>
          <Link
            href="/contact"
            className="btn-primary-church animate-pulse-gold px-8 py-4 rounded-xl font-semibold text-base flex items-center gap-2.5 shadow-lg shadow-church-green/30">
            Plan Your Visit
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 12h12" />
            </svg>
          </Link>
          <Link
            href="/sermons"
            className="px-8 py-4 rounded-xl font-semibold text-base flex items-center gap-2.5 border-2 border-church-gold/70 text-church-gold bg-white/5 hover:bg-church-gold hover:text-church-blue-dark backdrop-blur-sm transition-all duration-300">
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M14.752 11.168l-3.197-2.132A1 1 0 0010 9.87v4.263a1 1 0 001.555.832l3.197-2.132a1 1 0 000-1.664z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
            </svg>
            Watch Sermons
          </Link>
        </div>

        {/* Language chips */}
        <div
          className={`transition-all duration-700 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
          style={{ transitionDelay: '550ms' }}>
          <p className="text-white/50 text-xs tracking-widest uppercase mb-3 font-medium">Sunday Worship in</p>
          <div className="flex flex-wrap justify-center gap-2">
            {languages.map((lang) =>
            <span
              key={lang}
              className="px-3.5 py-1.5 rounded-full border border-white/20 bg-white/8 text-white/80 text-xs font-medium tracking-wide hover:border-church-gold/60 hover:text-church-gold backdrop-blur-sm transition-colors duration-200">
                {lang}
              </span>
            )}
          </div>
        </div>
      </div>

      {/* Floating glass card — service info — bottom of hero */}
      <div className={`absolute bottom-8 left-1/2 -translate-x-1/2 z-20 w-[90%] max-w-lg transition-all duration-1000 ${mounted ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-8'}`} style={{ transitionDelay: '700ms' }}>
        <div className="bg-white/90 backdrop-blur-xl rounded-2xl p-5 border border-church-gold/25 shadow-2xl">
          <div className="flex items-center gap-2 mb-2">
            <span className="w-2 h-2 rounded-full bg-church-green animate-pulse" />
            <span className="text-church-green text-xs font-bold tracking-widest uppercase">Every Sunday</span>
          </div>
          <p className="font-display text-church-green text-lg font-bold leading-tight mb-1">Join Us This Sunday</p>
          <p className="text-church-bronze text-xs leading-relaxed mb-3">Services at 7:30 AM, 9:30 AM, 11:30 AM & 6:30 PM</p>
          <div className="flex items-center gap-2 text-church-bronze/70 text-xs">
            <svg className="w-3.5 h-3.5 flex-shrink-0" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
              <path strokeLinecap="round" strokeLinejoin="round" d="M15 11a3 3 0 11-6 0 3 3 0 016 0z" />
            </svg>
            <span>Rajajinagar, Bengaluru</span>
          </div>
        </div>
      </div>
    </section>);

}