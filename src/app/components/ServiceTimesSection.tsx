'use client';
import React, { useEffect, useRef } from 'react';

const sundayServices = [
  { languages: 'Kannada / Tamil', time: '7:30 AM – 9:30 AM', note: 'Main Hall', color: 'from-church-green to-church-blue-light' },
  { languages: 'Malayalam / Kannada', time: '9:30 AM – 11:30 AM', note: 'Main Hall', color: 'from-church-blue-light to-church-green' },
  { languages: 'English / Telugu', time: '11:30 AM – 1:30 PM', note: 'Main Hall', color: 'from-church-green to-church-blue-light' },
  { languages: 'Kannada / Hindi', time: '6:30 PM – 8:30 PM', note: 'Main Hall', color: 'from-church-blue-light to-church-green' },
];

const zoomServices = [
  { name: 'Daily Morning Devotion', time: '7:00 AM – 8:00 AM', days: 'Daily' },
  { name: 'Daily Intercessory Prayer', time: '11:30 AM – 12:30 PM', days: 'Daily' },
  { name: 'Bible Study', time: '7:30 PM – 8:30 PM', days: 'Tue – Thu' },
];

const weeklyServices = [
  { name: 'Life Group', time: '7:30 PM – 8:30 PM', day: 'Monday' },
  { name: "Women\'s Fellowship", time: '10:30 AM – 12:30 PM', day: 'Wednesday' },
  { name: 'Cottage Prayer', time: '7:30 PM – 8:30 PM', day: 'Friday' },
  { name: 'Youth Meeting', time: '6:00 PM – 7:20 PM', day: 'Saturday' },
  { name: 'Workers Meeting', time: '7:30 PM – 8:30 PM', day: 'Saturday' },
];

export default function ServiceTimesSection() {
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
    sectionRef?.current?.querySelectorAll('.animate-on-scroll')?.forEach((el) => observer?.observe(el));
    return () => observer?.disconnect();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="py-24 bg-church-sand relative overflow-hidden"
      aria-labelledby="service-times-heading"
    >
      <div className="absolute inset-0 wave-texture opacity-30 pointer-events-none" />
      <div className="absolute top-0 right-0 w-80 h-80 bg-church-green/[0.04] rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="text-center mb-16 animate-on-scroll">
          <span className="inline-block text-xs font-semibold tracking-widest uppercase text-church-gold mb-3">Join Us</span>
          <div className="section-divider-gold w-16 mx-auto mb-5" />
          <h2 id="service-times-heading" className="font-display text-4xl sm:text-5xl lg:text-6xl font-bold text-church-green">
            A Service for Every <span className="text-gradient-gold">Language</span>
          </h2>
          <p className="text-church-bronze mt-5 max-w-xl mx-auto text-sm sm:text-base leading-relaxed">
            We celebrate God&apos;s presence in multiple languages every Sunday — because every heart deserves to worship in its mother tongue.
          </p>
        </div>

        {/* Sunday Worship Services */}
        <div className="mb-14 animate-on-scroll">
          <h3 className="font-display text-2xl font-semibold text-church-green mb-8 flex items-center gap-3">
            <span className="w-10 h-0.5 bg-church-gold" />
            Sunday Worship Services
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {sundayServices?.map((service, i) => (
              <div
                key={service?.languages}
                className="animate-on-scroll bg-white rounded-2xl overflow-hidden border border-church-gold/15 card-hover-lift group shadow-sm"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className={`bg-gradient-to-r ${service?.color} h-1.5`} />
                <div className="p-6">
                  <div className="w-11 h-11 rounded-xl bg-church-green flex items-center justify-center mb-4 group-hover:scale-110 transition-transform duration-300 shadow-md shadow-church-green/15">
                    <svg className="w-5 h-5 text-church-gold" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M10.5 21l5.25-11.25L21 21m-9-3h7.5M3 5.621a48.474 48.474 0 016-.371m0 0c1.12 0 2.233.038 3.334.114M9 5.25V3m3.334 2.364C11.176 10.658 7.69 15.08 3 17.502m9.334-12.138c.896.061 1.785.147 2.666.257m-4.589 8.495a18.023 18.023 0 01-3.827-5.802" />
                    </svg>
                  </div>
                  <h3 className="font-display text-lg font-bold text-church-green mb-1.5 leading-snug">{service?.languages}</h3>
                  <p className="text-church-gold font-semibold text-sm mb-1.5">{service?.time}</p>
                  <p className="text-church-bronze/60 text-xs flex items-center gap-1.5">
                    <svg className="w-3 h-3" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M17.657 16.657L13.414 20.9a1.998 1.998 0 01-2.827 0l-4.244-4.243a8 8 0 1111.314 0z" />
                    </svg>
                    {service?.note}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Online Zoom Services */}
        <div className="mb-14 animate-on-scroll" style={{ transitionDelay: '200ms' }}>
          <h3 className="font-display text-2xl font-semibold text-church-green mb-8 flex items-center gap-3">
            <span className="w-10 h-0.5 bg-church-gold" />
            Online Zoom Services
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-5">
            {zoomServices?.map((service, i) => (
              <div
                key={service?.name}
                className="bg-white rounded-2xl p-6 border border-church-gold/15 card-hover-lift shadow-sm group"
                style={{ transitionDelay: `${i * 80}ms` }}
              >
                <div className="flex items-start gap-4">
                  <div className="w-10 h-10 rounded-xl bg-church-green/8 flex items-center justify-center flex-shrink-0 mt-0.5 group-hover:bg-church-green group-hover:shadow-md transition-all duration-300">
                    <svg className="w-5 h-5 text-church-green group-hover:text-church-gold transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="1.5" viewBox="0 0 24 24" aria-hidden="true">
                      <path strokeLinecap="round" strokeLinejoin="round" d="M15 10l4.553-2.069A1 1 0 0121 8.82v6.36a1 1 0 01-1.447.894L15 14M5 18h8a2 2 0 002-2V8a2 2 0 00-2-2H5a2 2 0 00-2 2v8a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <p className="text-xs font-bold text-church-gold uppercase tracking-wide mb-1">{service?.days}</p>
                    <h4 className="font-display text-base font-semibold text-church-green mb-1">{service?.name}</h4>
                    <p className="text-church-bronze text-sm font-medium">{service?.time}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
          <div className="mt-5">
            <a
              href="https://wa.me/919743316337"
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-church-green hover:text-church-gold text-sm font-semibold transition-colors duration-200 group"
            >
              Join Us Online
              <svg className="w-4 h-4 group-hover:translate-x-1 transition-transform duration-200" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5" />
              </svg>
            </a>
          </div>
        </div>

        {/* Additional Weekly Services */}
        <div className="animate-on-scroll" style={{ transitionDelay: '300ms' }}>
          <h3 className="font-display text-2xl font-semibold text-church-green mb-8 flex items-center gap-3">
            <span className="w-10 h-0.5 bg-church-gold" />
            Additional Weekly Services
          </h3>
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4">
            {weeklyServices?.map((service, i) => (
              <div
                key={`${service?.name}-${i}`}
                className="bg-white rounded-xl p-5 border border-church-gold/15 card-hover-lift shadow-sm text-center group"
                style={{ transitionDelay: `${i * 60}ms` }}
              >
                <div className="w-9 h-9 rounded-lg bg-church-gold/10 flex items-center justify-center mx-auto mb-3 group-hover:bg-church-gold group-hover:shadow-md transition-all duration-300">
                  <svg className="w-4 h-4 text-church-gold group-hover:text-white transition-colors duration-300" fill="none" stroke="currentColor" strokeWidth="2" viewBox="0 0 24 24" aria-hidden="true">
                    <path strokeLinecap="round" strokeLinejoin="round" d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                  </svg>
                </div>
                <p className="text-church-green font-bold text-xs uppercase tracking-wide mb-1.5">{service?.day}</p>
                <h4 className="font-display text-sm font-semibold text-church-green mb-1 leading-snug">{service?.name}</h4>
                <p className="text-church-gold text-xs font-semibold">{service?.time}</p>
              </div>
            ))}
          </div>
        </div>

        {/* Plan visit CTA */}
        <div className="text-center mt-14 animate-on-scroll">
          <a
            href="/contact"
            className="btn-primary-church inline-flex items-center gap-2 px-8 py-4 rounded-xl font-semibold text-base shadow-lg shadow-church-green/20"
          >
            Plan Your Visit This Sunday
            <svg className="w-4 h-4" fill="none" stroke="currentColor" strokeWidth="2.5" viewBox="0 0 24 24" aria-hidden="true">
              <path strokeLinecap="round" strokeLinejoin="round" d="M13 7l5 5-5 5M6 12h12"/>
            </svg>
          </a>
        </div>
      </div>
    </section>
  );
}