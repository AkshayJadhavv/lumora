'use client'

import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import Reveal from '@/components/animations/Reveal'

const services = ['Website Design', 'Website Development', 'Brand Identity', 'Full Package']
const budgets = ['Under ₹30k', '₹30k – ₹60k', '₹60k – ₹1L', '₹1L+']

export default function ContactPage() {
  const [selected, setSelected] = useState<string[]>([])
  const [budget, setBudget] = useState('')
  const [submitted, setSubmitted] = useState(false)
  const [form, setForm] = useState({ name: '', email: '', company: '', message: '' })

  const toggle = (val: string) =>
    setSelected(prev => prev.includes(val) ? prev.filter(v => v !== val) : [...prev, val])

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault()
    setSubmitted(true)
  }

  return (
    <>
      {/* Hero */}
      <section className="pt-40 pb-20 max-w-[1400px] mx-auto px-6 md:px-10">
        <Reveal>
          <p className="text-muted text-xs uppercase tracking-[0.25em] mb-6 flex items-center gap-3">
            <span className="w-8 h-px bg-accent inline-block" />
            Let&apos;s Talk
          </p>
        </Reveal>
        <Reveal delay={0.1}>
          <h1 className="font-display font-bold text-[clamp(2.8rem,8vw,7rem)] leading-[0.95] tracking-tight text-foreground mb-6 max-w-3xl">
            Tell us about your{' '}
            <span className="italic text-accent">brand.</span>
          </h1>
        </Reveal>
        <Reveal delay={0.15}>
          <p className="text-muted text-base leading-relaxed max-w-xl">
            Fill out the form below and we&apos;ll get back to you within 24 hours. If you&apos;d rather talk first, drop us an email at{' '}
            <a href="mailto:hello@lumora.in" className="text-accent hover:underline">hello@lumora.in</a>.
          </p>
        </Reveal>
      </section>

      {/* Form + Info */}
      <section className="pb-28 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_360px] gap-16">
          {/* Form */}
          <Reveal>
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.form
                  key="form"
                  onSubmit={handleSubmit}
                  className="space-y-8"
                >
                  {/* Name + Email */}
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    {[
                      { label: 'Your name', key: 'name', type: 'text', placeholder: 'Priya Sharma' },
                      { label: 'Email address', key: 'email', type: 'email', placeholder: 'priya@example.com' },
                    ].map(field => (
                      <div key={field.key}>
                        <label className="block text-muted text-xs uppercase tracking-widest mb-2">
                          {field.label}
                        </label>
                        <input
                          required
                          type={field.type}
                          placeholder={field.placeholder}
                          value={form[field.key as keyof typeof form]}
                          onChange={e => setForm(prev => ({ ...prev, [field.key]: e.target.value }))}
                          className="w-full bg-card border border-border/60 rounded-xl px-4 py-3.5 text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
                        />
                      </div>
                    ))}
                  </div>

                  {/* Company */}
                  <div>
                    <label className="block text-muted text-xs uppercase tracking-widest mb-2">
                      Business / Brand name
                    </label>
                    <input
                      type="text"
                      placeholder="Rasa Restaurant, Bloom Boutique…"
                      value={form.company}
                      onChange={e => setForm(prev => ({ ...prev, company: e.target.value }))}
                      className="w-full bg-card border border-border/60 rounded-xl px-4 py-3.5 text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors"
                    />
                  </div>

                  {/* Services */}
                  <div>
                    <label className="block text-muted text-xs uppercase tracking-widest mb-4">
                      What are you looking for?
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {services.map(s => (
                        <button
                          key={s}
                          type="button"
                          onClick={() => toggle(s)}
                          className={`px-4 py-2.5 rounded-full text-sm border transition-all duration-200 ${
                            selected.includes(s)
                              ? 'bg-accent text-background border-accent'
                              : 'border-border/60 text-muted hover:border-foreground/40 hover:text-foreground'
                          }`}
                        >
                          {s}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Budget */}
                  <div>
                    <label className="block text-muted text-xs uppercase tracking-widest mb-4">
                      Approximate budget
                    </label>
                    <div className="flex flex-wrap gap-3">
                      {budgets.map(b => (
                        <button
                          key={b}
                          type="button"
                          onClick={() => setBudget(b)}
                          className={`px-4 py-2.5 rounded-full text-sm border transition-all duration-200 ${
                            budget === b
                              ? 'bg-accent text-background border-accent'
                              : 'border-border/60 text-muted hover:border-foreground/40 hover:text-foreground'
                          }`}
                        >
                          {b}
                        </button>
                      ))}
                    </div>
                  </div>

                  {/* Message */}
                  <div>
                    <label className="block text-muted text-xs uppercase tracking-widest mb-2">
                      Tell us about your project
                    </label>
                    <textarea
                      rows={5}
                      required
                      placeholder="What's the brand, what are you trying to achieve, any timeline…"
                      value={form.message}
                      onChange={e => setForm(prev => ({ ...prev, message: e.target.value }))}
                      className="w-full bg-card border border-border/60 rounded-xl px-4 py-3.5 text-foreground text-sm placeholder:text-muted/50 focus:outline-none focus:border-accent transition-colors resize-none"
                    />
                  </div>

                  {/* Submit */}
                  <button
                    type="submit"
                    className="pill-btn inline-flex items-center gap-2.5 px-8 py-4 rounded-full bg-accent text-background text-sm font-semibold tracking-wide"
                  >
                    <span>Send message</span>
                    <svg width="14" height="14" viewBox="0 0 14 14" fill="none" className="relative z-10">
                      <path d="M1 7H13M7 1L13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                    </svg>
                  </button>
                </motion.form>
              ) : (
                <motion.div
                  key="success"
                  initial={{ opacity: 0, y: 30 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.6, ease: [0.16, 1, 0.3, 1] }}
                  className="bg-card rounded-3xl border border-accent/30 p-12 text-center"
                >
                  <div className="w-16 h-16 rounded-full bg-accent/20 flex items-center justify-center mx-auto mb-6">
                    <span className="text-accent text-2xl">✦</span>
                  </div>
                  <h3 className="font-display font-bold text-3xl text-foreground mb-4">
                    Message received!
                  </h3>
                  <p className="text-muted text-sm leading-relaxed max-w-sm mx-auto">
                    We&apos;ll review your brief and get back to you within 24 hours. In the meantime, feel free to browse our work.
                  </p>
                  <div className="mt-8 flex gap-3 justify-center">
                    <a href="/work" className="pill-btn inline-flex items-center gap-2 px-5 py-2.5 rounded-full border border-foreground/25 text-sm text-foreground">
                      <span>View our work</span>
                    </a>
                  </div>
                </motion.div>
              )}
            </AnimatePresence>
          </Reveal>

          {/* Info sidebar */}
          <Reveal delay={0.2} direction="left">
            <div className="space-y-8 lg:sticky lg:top-28">
              <div className="bg-card rounded-2xl border border-border/40 p-6 space-y-6">
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest mb-2">Email</p>
                  <a href="mailto:hello@lumora.in" className="text-accent hover:underline text-sm font-medium">
                    hello@lumora.in
                  </a>
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest mb-2">Phone</p>
                  <a href="tel:+919876543210" className="text-foreground text-sm hover:text-accent transition-colors">
                    +91 98765 43210
                  </a>
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest mb-2">Location</p>
                  <p className="text-foreground text-sm">Pune, Maharashtra, India</p>
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest mb-2">Response time</p>
                  <p className="text-foreground text-sm">Within 24 hours</p>
                </div>
              </div>

              <div className="bg-card rounded-2xl border border-border/40 p-6">
                <p className="text-foreground font-semibold text-sm mb-3">Follow our work</p>
                <div className="space-y-2">
                  {['Instagram', 'Behance', 'LinkedIn'].map(p => (
                    <a
                      key={p}
                      href="#"
                      className="flex items-center justify-between text-muted hover:text-accent text-sm py-2 border-b border-border/40 last:border-0 transition-colors group"
                    >
                      {p}
                      <svg width="11" height="11" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
                        <path d="M2 12L12 2M12 2H5M12 2V9" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                      </svg>
                    </a>
                  ))}
                </div>
              </div>
            </div>
          </Reveal>
        </div>
      </section>
    </>
  )
}
