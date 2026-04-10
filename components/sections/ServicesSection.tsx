'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { services } from '@/lib/data/services'
import Reveal from '@/components/animations/Reveal'
import Link from 'next/link'

export default function ServicesSection() {
  const [openId, setOpenId] = useState<string | null>('1')

  return (
    <section className="py-28 border-t border-gray-200 bg-white">
      <div className="max-w-[1400px] mx-auto px-6 md:px-10">
        {/* Header */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 mb-16">
          <div>
            <Reveal>
              <p className="text-gray-500 text-xs uppercase tracking-[0.25em] mb-4 flex items-center gap-3">
                <span className="w-8 h-px bg-gray-800 inline-block" />
                Services
              </p>
            </Reveal>
            <Reveal delay={0.1}>
              <h2 className="font-display font-bold text-[clamp(2rem,5vw,3.8rem)] leading-[1.05] tracking-tight text-gray-900">
                What we bring to every project.
              </h2>
            </Reveal>
          </div>
          <Reveal delay={0.15}>
            <p className="text-gray-600 text-base leading-relaxed self-end max-w-md">
              Three core services. Delivered with a level of craft and attention usually reserved for enterprise budgets.
            </p>
          </Reveal>
        </div>

        {/* Accordion */}
        <div className="divide-y divide-gray-200 border-t border-gray-200">
          {services.map((service, i) => (
            <Reveal key={service.id} delay={i * 0.1}>
              <div>
                <button
                  onClick={() => setOpenId(openId === service.id ? null : service.id)}
                  className="w-full flex items-center justify-between py-8 group text-left"
                >
                  <div className="flex items-center gap-6 md:gap-10">
                    <span className="text-gray-400 text-sm font-mono">{service.number}</span>
                    <span className="font-display font-bold text-[clamp(1.5rem,3.5vw,2.8rem)] tracking-tight text-gray-900 group-hover:text-gray-700 transition-colors duration-300">
                      {service.title}
                    </span>
                  </div>
                  <div className="flex items-center gap-4 shrink-0">
                    <span className="hidden md:block text-gray-500 text-sm">Starting at {service.startingAt}</span>
                    <div
                      className={`w-9 h-9 rounded-full border border-gray-300 flex items-center justify-center transition-all duration-300 ${
                        openId === service.id ? 'bg-gray-900 border-gray-900 rotate-45' : 'group-hover:border-gray-600'
                      }`}
                    >
                      <svg width="13" height="13" viewBox="0 0 14 14" fill="none">
                        <path
                          d="M7 1V13M1 7H13"
                          stroke={openId === service.id ? '#ffffff' : 'currentColor'}
                          strokeWidth="1.5"
                          strokeLinecap="round"
                        />
                      </svg>
                    </div>
                  </div>
                </button>

                <AnimatePresence initial={false}>
                  {openId === service.id && (
                    <motion.div
                      key="content"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
                      className="overflow-hidden"
                    >
                      <div className="pb-10 pl-[calc(1rem+2.5rem)] md:pl-[calc(1rem+4rem)] grid grid-cols-1 md:grid-cols-2 gap-8">
                        <p className="text-gray-600 text-sm leading-relaxed">{service.description}</p>
                        <div>
                          <p className="text-gray-500 text-xs uppercase tracking-widest mb-4">What's included</p>
                          <ul className="space-y-2">
                            {service.deliverables.map(d => (
                              <li key={d} className="flex items-start gap-2.5 text-sm text-gray-600">
                                <span className="text-gray-700 mt-0.5 shrink-0">✦</span>
                                {d}
                              </li>
                            ))}
                          </ul>
                          <div className="mt-6">
                            <Link
                              href="/contact"
                              className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-gray-300 text-xs font-medium text-gray-900 hover:bg-gray-900 hover:text-white hover:border-gray-900 transition-all duration-300"
                            >
                              <span>Get a quote</span>
                              <svg width="11" height="11" viewBox="0 0 14 14" fill="none" className="relative z-10">
                                <path d="M1 7H13M7 1L13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                              </svg>
                            </Link>
                          </div>
                        </div>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  )
}