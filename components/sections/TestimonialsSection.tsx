'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { testimonials } from '@/lib/data/testimonials'
import Reveal from '@/components/animations/Reveal'

export default function TestimonialsSection() {
  const [active, setActive] = useState(0)

  const prev = () => setActive(i => (i - 1 + testimonials.length) % testimonials.length)
  const next = () => setActive(i => (i + 1) % testimonials.length)

  const t = testimonials[active]

  return (
    <section className="py-28 border-t border-border/40">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-16">
          <div>
            <Reveal>
              <p className="text-muted text-xs uppercase tracking-[0.25em] mb-4 flex items-center gap-3">
                <span className="w-8 h-px bg-accent inline-block" />
                Testimonials
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.8rem)] leading-[1.05] tracking-tight text-foreground max-w-md">
                Words from the brands we&apos;ve built.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15} direction="left">
            <div className="flex items-center gap-3">
              <button
                onClick={prev}
                className="w-11 h-11 rounded-full border border-border/60 flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M13 7H1M7 13L1 7L7 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
              <span className="text-muted text-sm tabular-nums">
                {String(active + 1).padStart(2, '0')} / {String(testimonials.length).padStart(2, '0')}
              </span>
              <button
                onClick={next}
                className="w-11 h-11 rounded-full border border-border/60 flex items-center justify-center hover:border-accent hover:text-accent transition-colors"
              >
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M1 7H13M7 1L13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </button>
            </div>
          </Reveal>
        </div>

        {/* Testimonial card */}
        <AnimatePresence mode="wait">
          <motion.div
            key={active}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -30 }}
            transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
            className="bg-card rounded-3xl border border-border/40 p-8 md:p-14 relative overflow-hidden"
          >
            {/* Large quote mark */}
            <div className="absolute -top-4 -left-2 text-[10rem] leading-none font-display text-foreground/5 select-none pointer-events-none">
              &ldquo;
            </div>

            <div className="relative">
              {/* Stars */}
              <div className="flex gap-1 mb-8">
                {Array(t.rating).fill(0).map((_, i) => (
                  <span key={i} className="text-accent text-lg">★</span>
                ))}
              </div>

              <p className="font-display text-[clamp(1.2rem,3vw,2rem)] leading-[1.35] text-foreground/90 italic mb-10 max-w-3xl">
                &ldquo;{t.text}&rdquo;
              </p>

              <div className="flex items-center gap-4">
                <div className="w-10 h-10 rounded-full bg-accent/20 flex items-center justify-center text-accent font-semibold text-sm">
                  {t.name.charAt(0)}
                </div>
                <div>
                  <p className="text-foreground font-semibold text-sm">{t.name}</p>
                  <p className="text-muted text-xs">{t.role}, {t.company}</p>
                </div>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>

        {/* Dots */}
        <div className="flex items-center justify-center gap-2 mt-8">
          {testimonials.map((_, i) => (
            <button
              key={i}
              onClick={() => setActive(i)}
              className={`rounded-full transition-all duration-300 ${
                i === active ? 'w-6 h-2 bg-accent' : 'w-2 h-2 bg-border/60 hover:bg-muted'
              }`}
            />
          ))}
        </div>
      </div>
    </section>
  )
}
