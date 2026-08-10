'use client';
import React, { useEffect, useRef } from 'react';
import Link from 'next/link';

const whyReasons = [
  'Experience God\'s transformative presence in a vibrant atmosphere of worship.',
  'Receive relevant, life-giving biblical teaching that applies to your everyday life.',
  'Find your place in a warm and welcoming community that feels like family.',
  'Receive prayer support and encouragement through life\'s challenges.',
  'Grow in your faith through intentional discipleship and mentorship.',
  'Engage in programs and ministries designed for every age and stage of life.',
];

export default function AboutSection() {
  const sectionRef = useRef<HTMLElement>(null);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            entry.target.classList.add('is-visible');
          }
        });
      },
      { threshold: 0.1 }
    );
    const elements = sectionRef?.current?.querySelectorAll('.animate-on-scroll');
    elements?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-church-ivory relative overflow-hidden"
      aria-labelledby="about-heading">
      <div className="absolute inset-0 wave-texture opacity-20 pointer-events-none" />

      {/* Decorative blurred orbs */}
      <div className="absolute top-20 right-0 w-80 h-80 bg-church-green/[0.04] rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 left-0 w-64 h-64 bg-church-gold/[0.06] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">

        {/* Why Attend Bethesda AG? */}
        <div className="mb-24">
          <div className="text-center mb-14 animate-on-scroll">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-church-gold mb-3">Why Us</span>
            <div className="section-divider-gold w-16 mx-auto mb-5" />
            <h2 id="about-heading" className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-church-green leading-tight">
              Why Attend <span className="text-gradient-gold">Bethesda AG?</span>
            </h2>
            <p className="text-church-bronze mt-5 max-w-2xl mx-auto text-sm sm:text-base leading-relaxed">
              At Bethesda AG, we believe church is more than a building — it&apos;s a family where lives are changed. Here, you&apos;ll discover a place to belong, grow in your faith, and make a difference.
            </p>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 mb-12">
            {whyReasons?.map((reason, i) => (
              <div
                key={i}
                className="animate-on-scroll bg-white rounded-2xl p-6 border border-church-gold/15 card-hover-lift shadow-sm flex items-start gap-4 group"
                style={{ transitionDelay: `${i * 70}ms` }}
              >
                <div className="w-8 h-8 rounded-full bg-church-green flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:scale-110 transition-transform duration-300">
                  <svg className="w-4 h-4 text-church-gold" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M5 13l4 4L19 7" />
                  </svg>
                </div>
                <p className="text-church-bronze text-sm leading-relaxed">{reason}</p>
              </div>
            ))}
          </div>

          <div className="text-center animate-on-scroll">
            <Link href="/contact" className="btn-primary-church inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base shadow-lg shadow-church-green/20">
              Join Us This Sunday!
              <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 12h12" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Mission & Vision */}
        <div className="animate-on-scroll mb-16">
          <div className="text-center mb-14">
            <span className="inline-block text-xs font-semibold tracking-widest uppercase text-church-gold mb-3">Our Heart</span>
            <div className="section-divider-gold w-16 mx-auto mb-5" />
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-church-green">
              Our Mission & <span className="text-gradient-gold">Vision</span>
            </h2>
            <p className="text-church-bronze mt-5 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
              The heart behind everything we do at Bethesda AG Church.
            </p>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 mb-12">
            {/* Mission */}
            <div className="bg-white rounded-3xl p-8 lg:p-10 border border-church-gold/20 shadow-md relative overflow-hidden group card-hover-lift">
              <div className="absolute top-0 right-0 w-40 h-40 bg-church-green/[0.04] rounded-full -translate-y-12 translate-x-12 pointer-events-none group-hover:scale-125 transition-transform duration-700" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-church-green flex items-center justify-center mb-6 shadow-lg shadow-church-green/20">
                  <svg className="w-7 h-7 text-church-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-church-green mb-3">Our Mission</h3>
                <p className="text-church-gold/80 text-xs italic mb-4 font-medium">&ldquo;A new command I give you: Love one another. As I have loved you, so you must love one another.&rdquo; — John 13:34</p>
                <p className="text-church-bronze text-sm leading-relaxed mb-6">
                  Our mission is to be a community defined by genuine, selfless love that reflects God&apos;s heart for humanity.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Loving Genuinely', 'Serving Selflessly', 'Reflecting Christ']?.map((tag) => (
                    <span key={tag} className="px-3.5 py-1.5 rounded-full bg-church-green/8 text-church-green text-xs font-semibold border border-church-green/15">{tag}</span>
                  ))}
                </div>
              </div>
            </div>

            {/* Vision */}
            <div className="bg-white rounded-3xl p-8 lg:p-10 border border-church-gold/20 shadow-md relative overflow-hidden group card-hover-lift">
              <div className="absolute top-0 right-0 w-40 h-40 bg-church-gold/[0.06] rounded-full -translate-y-12 translate-x-12 pointer-events-none group-hover:scale-125 transition-transform duration-700" />
              <div className="relative z-10">
                <div className="w-14 h-14 rounded-2xl bg-church-gold flex items-center justify-center mb-6 shadow-lg shadow-church-gold/20">
                  <svg className="w-7 h-7 text-white" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z" />
                  </svg>
                </div>
                <h3 className="font-display text-2xl lg:text-3xl font-bold text-church-green mb-3">Our Vision</h3>
                <p className="text-church-bronze text-sm leading-relaxed mb-6">
                  To be a transformative community that raises up passionate disciples of Jesus. We aim to instill Kingdom values in every believer, empowering them to impact their homes, workplaces, and the city of Bangalore for Christ.
                </p>
                <div className="flex flex-wrap gap-2">
                  {['Raising Disciples', 'Instilling Kingdom Values', 'Impacting Our World']?.map((tag) => (
                    <span key={tag} className="px-3.5 py-1.5 rounded-full bg-church-gold/10 text-church-bronze text-xs font-semibold border border-church-gold/25">{tag}</span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Our Promise */}
        <div className="animate-on-scroll rounded-3xl p-8 sm:p-12 bg-church-green relative overflow-hidden shadow-xl">
          <div className="absolute inset-0 rounded-3xl pointer-events-none opacity-20" style={{backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(212,168,83,0.3) 1px, transparent 0)', backgroundSize: '24px 24px'}} />
          <div className="absolute top-0 right-0 w-48 h-48 bg-church-gold/10 rounded-full -translate-y-16 translate-x-16 pointer-events-none" />
          <div className="relative z-10 text-center max-w-3xl mx-auto">
            <div className="w-14 h-14 rounded-2xl bg-white/15 flex items-center justify-center mx-auto mb-5 backdrop-blur-sm border border-white/20">
              <svg className="w-7 h-7 text-church-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M9 12.75L11.25 15 15 9.75M21 12a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
            </div>
            <p className="text-church-gold text-sm uppercase tracking-widest font-bold mb-4">Our Promise to You</p>
            <div className="w-16 h-0.5 bg-church-gold/40 mx-auto mb-6" />
            <p className="font-display text-xl sm:text-2xl lg:text-3xl font-medium text-white leading-relaxed italic">
              &ldquo;Every person who walks through our doors will encounter God&apos;s Presence, Genuine Love, Biblical Teaching, Authentic Community, and Practical Hope.&rdquo;
            </p>
            <div className="mt-8">
              <Link href="/about" className="inline-flex items-center gap-2 px-7 py-3.5 rounded-xl font-semibold text-sm bg-church-gold text-church-blue-dark hover:bg-white hover:text-church-green transition-all duration-300 shadow-lg shadow-church-gold/20">
                Worship with Us →
              </Link>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
