'use client'

import { useRef } from 'react'
import { motion, useInView } from 'framer-motion'

const brandList = [
  'LORO PIANA',
  'HERMÈS',
  'EMPORIO ARMANI',
  'BILLIONAIRE',
  'BRIONI',
  'ZILLI',
]

const separator = ' · '

// Quadruple for seamless loop
const loopList = [...brandList, ...brandList, ...brandList, ...brandList]

export default function Brands() {
  const ref = useRef(null)
  const inView = useInView(ref, { once: true, margin: '-80px' })

  return (
    <section className="py-16 md:py-24 bg-dark-surface overflow-hidden" id="brendler">
      <motion.div
        ref={ref}
        initial={{ opacity: 0, y: 30 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.7 }}
        className="text-center mb-10 md:mb-14 px-4 sm:px-6"
      >
        <p className="text-gold text-[10px] tracking-widest uppercase font-sans font-medium mb-4">
          Dünya nişanları
        </p>
        <h2 className="section-heading">Brendlərimiz</h2>
      </motion.div>

      {/* Marquee track */}
      <div className="relative w-full overflow-hidden border-y border-border py-5 md:py-6">
        {/* Gradient fade edges */}
        <div
          className="absolute left-0 top-0 bottom-0 w-16 sm:w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to right, #1a1a1a, transparent)' }}
        />
        <div
          className="absolute right-0 top-0 bottom-0 w-16 sm:w-32 z-10 pointer-events-none"
          style={{ background: 'linear-gradient(to left, #1a1a1a, transparent)' }}
        />

        <div className="flex whitespace-nowrap marquee-inner">
          {loopList.map((brand, i) => (
            <span
              key={i}
              className="inline-flex items-center font-sans font-light text-gold tracking-widest text-xs sm:text-sm md:text-base"
            >
              <span className="hover:text-white transition-colors duration-300 cursor-default px-4 sm:px-6">
                {brand}
              </span>
              <span className="text-border text-lg sm:text-xl font-thin">{separator}</span>
            </span>
          ))}
        </div>
      </div>
    </section>
  )
}
