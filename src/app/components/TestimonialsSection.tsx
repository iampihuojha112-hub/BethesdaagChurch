'use client';
import React, { useState, useEffect, useRef, useCallback } from 'react';

const testimonials = [
  {
    quote: "Bethesda AG is a place of victory. Through the powerful prayers and uplifting worship, I have overcome many challenges in my life. God's presence is truly tangible here.",
    name: "Bindu K.T.",
    role: "Church Member",
    initials: "BK",
  },
  {
    quote: "Coming to Bethesda was the best decision of my life. I found not just a church, but a family that truly cares. The multilingual worship made me feel at home from my very first Sunday.",
    name: "Priya Nair",
    role: "Member",
    initials: "PN",
  },
  {
    quote: "The children\'s ministry has transformed our family. My kids love coming to church now — they come home singing worship songs and quoting scripture. We are so grateful.",
    name: "Rajesh & Sunita Kumar",
    role: "Family Ministry",
    initials: "RK",
  },
  {
    quote: "The prayer ministry changed everything for us. When we were going through a difficult season, the church came alongside us with genuine love and intercession. We were never alone.",
    name: "Ananya & Vikram Sharma",
    role: "Prayer Ministry",
    initials: "AS",
  },
];

export default function TestimonialsSection() {
  const [current, setCurrent] = useState(0);
  const [isTransitioning, setIsTransitioning] = useState(false);
  const intervalRef = useRef<ReturnType<typeof setInterval> | null>(null);

  const goTo = useCallback((index: number) => {
    setIsTransitioning(true);
    setTimeout(() => {
      setCurrent(index);
      setIsTransitioning(false);
    }, 300);
  }, []);

  const next = useCallback(() => {
    goTo((current + 1) % testimonials.length);
  }, [current, goTo]);

  useEffect(() => {
    intervalRef.current = setInterval(next, 5000);
    return () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  }, [next]);

  const pause = () => { if (intervalRef.current) clearInterval(intervalRef.current); };
  const resume = () => { intervalRef.current = setInterval(next, 5000); };

  return (
    <section
      className="py-24 bg-church-sand relative overflow-hidden"
      aria-labelledby="testimonials-heading"
      onMouseEnter={pause}
      onMouseLeave={resume}
    >
      <div className="absolute inset-0 wave-texture opacity-20 pointer-events-none" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-church-green/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-church-gold/[0.06] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-14">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-church-gold mb-3">Voices of Our Family</span>
          <div className="section-divider-gold w-16 mx-auto mb-5" />
          <h2 id="testimonials-heading" className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-church-green">
            Stories of <span className="text-gradient-gold">Grace</span>
          </h2>
          <p className="text-church-bronze mt-4 text-sm sm:text-base">Hear what our members have to say about their journey with us.</p>
        </div>

        {/* Quote card */}
        <div className="bg-white rounded-3xl p-8 sm:p-12 lg:p-14 border border-church-gold/20 shadow-xl relative overflow-hidden">
          {/* Large decorative quote mark */}
          <div className="absolute top-4 left-6 sm:top-6 sm:left-10 pointer-events-none select-none" aria-hidden="true">
            <svg width="72" height="72" viewBox="0 0 72 72" fill="none" className="text-church-gold/10">
              <path d="M30 36c0-6.627-5.373-12-12-12S6 29.373 6 36s5.373 12 12 12h6c0 6.627-5.373 12-12 12H6v6h12c9.941 0 18-8.059 18-18V36zm36 0c0-6.627-5.373-12-12-12s-12 5.373-12 12 5.373 12 12 12h6c0 6.627-5.373 12-12 12h-6v6h12c9.941 0 18-8.059 18-18V36z" fill="currentColor" />
            </svg>
          </div>

          {/* Decorative orb */}
          <div className="absolute -bottom-8 -right-8 w-40 h-40 bg-church-green/[0.03] rounded-full pointer-events-none" />

          <div
            className={`transition-all duration-300 relative z-10 ${isTransitioning ? 'opacity-0 translate-y-4' : 'opacity-100 translate-y-0'}`}
          >
            <p className="font-display text-xl sm:text-2xl lg:text-3xl text-church-green font-light italic leading-relaxed mb-10">
              &ldquo;{testimonials[current].quote}&rdquo;
            </p>
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 rounded-full bg-church-green flex items-center justify-center text-church-gold font-display font-bold text-base shadow-lg shadow-church-green/20">
                {testimonials[current].initials}
              </div>
              <div>
                <p className="text-church-green font-semibold text-base">{testimonials[current].name}</p>
                <p className="text-church-bronze text-sm">{testimonials[current].role}</p>
              </div>
            </div>
          </div>

          {/* Navigation dots */}
          <div className="flex items-center gap-2.5 mt-10 justify-center" role="tablist" aria-label="Testimonial navigation">
            {testimonials.map((_, i) => (
              <button
                key={i}
                onClick={() => goTo(i)}
                role="tab"
                aria-selected={i === current}
                aria-label={`Testimonial ${i + 1}`}
                className={`rounded-full transition-all duration-300 ${i === current ? 'w-8 h-2.5 bg-church-green shadow-sm' : 'w-2.5 h-2.5 bg-church-bronze/25 hover:bg-church-green/40'}`}
              />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}