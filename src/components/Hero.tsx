'use client'

import { motion } from 'framer-motion'

const container = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: {
      staggerChildren: 0.15,
      delayChildren: 0.3,
    },
  },
}

const fadeUp = {
  hidden: { opacity: 0, y: 30 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.9, ease: [0.25, 0.1, 0.25, 1] },
  },
}

const fadeIn = {
  hidden: { opacity: 0 },
  show: {
    opacity: 1,
    transition: { duration: 0.8, ease: 'easeOut' },
  },
}

export default function Hero() {
  return (
    <section
      className="relative min-h-screen flex flex-col items-center justify-center overflow-hidden bg-black"
      style={{ background: 'radial-gradient(ellipse at 50% 40%, #141414 0%, #000000 70%)' }}
    >
      {/* Subtle grid lines */}
      <div
        className="absolute inset-0 opacity-[0.04]"
        style={{
          backgroundImage:
            'linear-gradient(rgba(201,168,76,0.6) 1px, transparent 1px), linear-gradient(90deg, rgba(201,168,76,0.6) 1px, transparent 1px)',
          backgroundSize: '80px 80px',
        }}
      />

      {/* Radial vignette */}
      <div
        className="absolute inset-0 pointer-events-none"
        style={{
          background:
            'radial-gradient(ellipse at 50% 50%, transparent 30%, rgba(0,0,0,0.85) 100%)',
        }}
      />

      <motion.div
        className="relative z-10 flex flex-col items-center text-center w-full px-4 sm:px-8"
        variants={container}
        initial="hidden"
        animate="show"
      >
        {/* Eyebrow */}
        <motion.p
          variants={fadeIn}
          className="text-text-muted text-[9px] sm:text-[10px] tracking-widest uppercase font-sans font-medium mb-8 sm:mb-10"
        >
          Bakı · Azərbaycan · Est. 2024
        </motion.p>

        {/* Wordmark — responsive font + letter-spacing to prevent overflow */}
        <motion.div variants={fadeUp} className="overflow-hidden w-full flex justify-center">
          <h1
            className="font-sans font-black text-white select-none"
            style={{
              fontSize: 'clamp(2.8rem, 16vw, 14rem)',
              letterSpacing: 'clamp(0.06em, 1.4vw, 0.18em)',
              fontWeight: 800,
              lineHeight: 1,
              maxWidth: '100%',
            }}
          >
            LUCIDO
          </h1>
        </motion.div>

        {/* Italian tricolor stripe — scales proportionally */}
        <motion.div
          variants={fadeIn}
          className="flex items-center my-5 sm:my-6"
          style={{ width: 'clamp(5rem, 30vw, 12rem)', height: '2px' }}
        >
          <div className="flex-1 h-full" style={{ backgroundColor: '#009246' }} />
          <div className="flex-1 h-full" style={{ backgroundColor: '#ffffff' }} />
          <div className="flex-1 h-full" style={{ backgroundColor: '#ce2b37' }} />
        </motion.div>

        {/* Tagline — max 2 lines on mobile */}
        <motion.p
          variants={fadeUp}
          className="font-serif font-light text-white/80 text-center max-w-xs sm:max-w-none"
          style={{
            fontSize: 'clamp(1rem, 4vw, 1.75rem)',
            letterSpacing: '0.06em',
            fontStyle: 'italic',
            lineHeight: 1.4,
          }}
        >
          Kişi geyimində mükəmməllik
        </motion.p>

        {/* CTA buttons — min 44px height, stack on very small screens */}
        <motion.div
          variants={fadeUp}
          className="flex flex-col sm:flex-row items-center gap-3 mt-10 sm:mt-12 w-full sm:w-auto px-4 sm:px-0"
        >
          <a
            href="#kataloq"
            className="w-full sm:w-auto flex items-center justify-center text-xs tracking-widest uppercase font-sans font-semibold text-white border border-white/30 hover:border-gold hover:text-gold transition-all duration-300 px-8 min-h-[48px]"
          >
            Kataloqa bax
          </a>
          <a
            href="https://wa.me/994501234567"
            target="_blank"
            rel="noopener noreferrer"
            className="w-full sm:w-auto flex items-center justify-center text-xs tracking-widest uppercase font-sans font-semibold text-black min-h-[48px] px-8 transition-all duration-300"
            style={{ backgroundColor: '#C9A84C' }}
          >
            Əlaqə
          </a>
        </motion.div>
      </motion.div>

      {/* Scroll indicator */}
      <motion.div
        variants={fadeIn}
        initial="hidden"
        animate="show"
        transition={{ delay: 1.6 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3"
      >
        <span className="text-text-muted text-[9px] tracking-widest uppercase font-sans">
          Aşağı diyir
        </span>
        <motion.div
          animate={{ y: [0, 8, 0] }}
          transition={{ repeat: Infinity, duration: 1.8, ease: 'easeInOut' }}
          className="w-px h-8 sm:h-10"
          style={{ background: 'linear-gradient(to bottom, #C9A84C, transparent)' }}
        />
      </motion.div>
    </section>
  )
}
