'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const stats = [
  { value: '5+', label: 'Lüks brend' },
  { value: '100+', label: 'Unikal məhsul' },
  { value: '24/7', label: 'Müştəri dəstəyi' },
]

export default function About() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-20 md:py-28 bg-dark overflow-hidden" id="haqqimizda">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 md:px-12" ref={ref}>
        {/* Stack on mobile, 2-col on lg+ */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-24 items-center">

          {/* Text content */}
          <motion.div
            initial={{ opacity: 0, x: -40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1] }}
          >
            <p className="text-gold text-[10px] tracking-widest uppercase font-sans font-medium mb-6">
              Haqqımızda
            </p>

            <h2
              className="font-serif font-light text-white mb-7"
              style={{ fontSize: 'clamp(2rem, 5vw, 4rem)', lineHeight: 1.1 }}
            >
              Lüks geyimin
              <br />
              <span className="italic text-gold">yeni ünvanı.</span>
            </h2>

            <div className="space-y-4 text-text-muted font-sans font-light text-sm sm:text-base leading-relaxed">
              <p>
                LUCIDO Premium, Bakının qəlbindən dünyaya açılan bir lüks kişi geyim butitidir.
                Biz İtaliyanın ən möhtəşəm nişanlarının Azərbaycandakı yeganə rəsmi
                nümayəndəsiyik.
              </p>
              <p>
                Loro Piana-nın nazik kasmir parçalarından Hermès-in əlçatmaz dəri
                ayaqqabılarına qədər hər bir məhsul sənətkarlığın zirvəsini təmsil edir.
                Bizim üçün moda bir ifadə tərzidir — zövqün, zamanın və keyfiyyətin
                hekayəsidir.
              </p>
              <p>
                Hər alış-veriş özəl bir təcrübədir. Şəxsi stilist xidmətimizlə sizin üçün
                mükəmməl kombinasiyanı birlikdə yaradırıq.
              </p>
            </div>

            {/* Stats — 3 columns, compact on mobile */}
            <div className="flex items-start gap-6 sm:gap-10 mt-10 pt-8 border-t border-border">
              {stats.map((stat, i) => (
                <motion.div
                  key={stat.label}
                  initial={{ opacity: 0, y: 20 }}
                  animate={inView ? { opacity: 1, y: 0 } : {}}
                  transition={{ duration: 0.6, delay: 0.5 + i * 0.1 }}
                >
                  <p className="font-serif text-2xl sm:text-3xl font-light text-gold mb-1">
                    {stat.value}
                  </p>
                  <p className="text-text-muted text-[9px] sm:text-[10px] tracking-widest uppercase font-sans leading-tight">
                    {stat.label}
                  </p>
                </motion.div>
              ))}
            </div>

            <motion.a
              href="https://wa.me/994501234567"
              target="_blank"
              rel="noopener noreferrer"
              initial={{ opacity: 0, y: 20 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.6, delay: 0.8 }}
              className="inline-flex items-center gap-3 mt-8 sm:mt-10 text-xs tracking-widest uppercase font-sans font-semibold text-gold border border-gold hover:bg-gold hover:text-black transition-all duration-300 px-7 sm:px-8 min-h-[48px]"
            >
              Görüş təyin et
              <svg width="14" height="14" fill="none" stroke="currentColor" viewBox="0 0 24 24" strokeWidth={1.5}>
                <path strokeLinecap="round" strokeLinejoin="round" d="M17 8l4 4-4 4M3 12h18" />
              </svg>
            </motion.a>
          </motion.div>

          {/* Image placeholder — gold geometric CSS art */}
          <motion.div
            initial={{ opacity: 0, x: 40 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.9, ease: [0.25, 0.1, 0.25, 1], delay: 0.15 }}
            className="relative w-full"
          >
            <div
              className="relative w-full overflow-hidden"
              style={{ aspectRatio: '4/3', maxHeight: '480px', background: '#0a0a0a' }}
            >
              {/* Dark gradient base */}
              <div
                className="absolute inset-0"
                style={{
                  background: 'linear-gradient(135deg, #0a0a0a 0%, #141414 50%, #0f0f0f 100%)',
                }}
              />

              {/* Gold geometric grid — store interior mood */}
              <div
                className="absolute inset-0 opacity-20"
                style={{
                  backgroundImage:
                    'linear-gradient(rgba(201,168,76,0.5) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.5) 1px, transparent 1px)',
                  backgroundSize: '48px 48px',
                }}
              />

              {/* Diagonal geometric accent lines */}
              <svg
                className="absolute inset-0 w-full h-full opacity-10"
                preserveAspectRatio="none"
                viewBox="0 0 400 300"
              >
                <line x1="0" y1="300" x2="400" y2="0" stroke="#C9A84C" strokeWidth="0.5" />
                <line x1="0" y1="200" x2="400" y2="100" stroke="#C9A84C" strokeWidth="0.5" />
                <line x1="100" y1="300" x2="400" y2="60" stroke="#C9A84C" strokeWidth="0.3" />
              </svg>

              {/* Center gold diamond */}
              <div className="absolute inset-0 flex items-center justify-center">
                <div
                  className="relative"
                  style={{
                    width: 'clamp(80px, 18vw, 120px)',
                    height: 'clamp(80px, 18vw, 120px)',
                    border: '1px solid rgba(201,168,76,0.3)',
                    transform: 'rotate(45deg)',
                  }}
                >
                  <div
                    className="absolute inset-4"
                    style={{
                      border: '1px solid rgba(201,168,76,0.15)',
                    }}
                  />
                  {/* Monogram inside — counter-rotated */}
                  <div
                    className="absolute inset-0 flex items-center justify-center"
                    style={{ transform: 'rotate(-45deg)' }}
                  >
                    <span
                      className="font-sans font-black text-white/20 select-none"
                      style={{ fontSize: 'clamp(1.4rem, 4vw, 2.2rem)', letterSpacing: '0.15em' }}
                    >
                      L
                    </span>
                  </div>
                </div>
              </div>

              {/* Corner bracket accents */}
              <div className="absolute top-5 left-5 w-10 h-10 sm:w-14 sm:h-14 border-l border-t border-gold/30" />
              <div className="absolute top-5 right-5 w-10 h-10 sm:w-14 sm:h-14 border-r border-t border-gold/30" />
              <div className="absolute bottom-5 left-5 w-10 h-10 sm:w-14 sm:h-14 border-l border-b border-gold/30" />
              <div className="absolute bottom-5 right-5 w-10 h-10 sm:w-14 sm:h-14 border-r border-b border-gold/30" />

              {/* Horizontal accent lines */}
              <div
                className="absolute left-5 right-5 top-1/3"
                style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.2), transparent)' }}
              />
              <div
                className="absolute left-5 right-5 bottom-1/3"
                style={{ height: '1px', background: 'linear-gradient(to right, transparent, rgba(201,168,76,0.2), transparent)' }}
              />

              {/* Italian stripe bottom label */}
              <div className="absolute bottom-0 left-0 right-0 flex flex-col items-center pb-4">
                <span className="text-text-muted text-[9px] tracking-widest uppercase font-sans mb-2">
                  Bakı · Azərbaycan
                </span>
                <div className="flex h-px w-16">
                  <div className="flex-1" style={{ backgroundColor: '#009246' }} />
                  <div className="flex-1" style={{ backgroundColor: '#ffffff' }} />
                  <div className="flex-1" style={{ backgroundColor: '#ce2b37' }} />
                </div>
              </div>
            </div>

            {/* Offset accent box — desktop only */}
            <div
              className="absolute -bottom-5 -right-5 w-1/2 h-16 border border-border hidden lg:flex items-center justify-center"
              style={{ backgroundColor: '#0a0a0a' }}
            >
              <div className="flex h-0.5 w-20">
                <div className="flex-1" style={{ backgroundColor: '#009246' }} />
                <div className="flex-1" style={{ backgroundColor: '#ffffff' }} />
                <div className="flex-1" style={{ backgroundColor: '#ce2b37' }} />
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
