import type { Metadata } from 'next'
import { notFound } from 'next/navigation'
import Image from 'next/image'
import Link from 'next/link'
import { projects } from '@/lib/data/projects'
import Reveal from '@/components/animations/Reveal'
import CtaSection from '@/components/sections/CtaSection'

interface Props {
  params: { slug: string }
}

export async function generateStaticParams() {
  return projects.map(p => ({ slug: p.slug }))
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const project = projects.find(p => p.slug === params.slug)
  if (!project) return {}
  return {
    title: project.title,
    description: project.description,
  }
}

export default function ProjectDetailPage({ params }: Props) {
  const project = projects.find(p => p.slug === params.slug)
  if (!project) notFound()

  const otherProjects = projects.filter(p => p.slug !== project.slug).slice(0, 3)

  return (
    <>
      {/* Hero */}
      <section className="pt-36 pb-0">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10 mb-10">
          <Reveal>
            <Link
              href="/work"
              className="inline-flex items-center gap-2 text-muted hover:text-foreground text-xs uppercase tracking-widest transition-colors mb-10 group"
            >
              <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="transition-transform group-hover:-translate-x-0.5">
                <path d="M13 7H1M7 13L1 7L7 1" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              All Work
            </Link>
          </Reveal>

          <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-12">
            <div>
              <Reveal delay={0.05}>
                <p className="text-muted text-xs uppercase tracking-[0.25em] mb-4">
                  {project.category} · {project.year}
                </p>
              </Reveal>
              <Reveal delay={0.1}>
                <h1 className="font-display font-bold text-[clamp(2.5rem,7vw,6rem)] leading-[0.95] tracking-tight text-foreground">
                  {project.title}
                </h1>
              </Reveal>
            </div>
            <Reveal delay={0.15} direction="left">
              <p className="text-muted text-base leading-relaxed max-w-sm">{project.description}</p>
            </Reveal>
          </div>
        </div>

        {/* Hero image */}
        <Reveal>
          <div className="relative w-full aspect-[16/8] md:aspect-[16/7] overflow-hidden img-hover">
            <Image
              src={project.images[0]}
              alt={project.title}
              fill
              className="object-cover"
              priority
              sizes="100vw"
            />
            <div className="absolute inset-0 bg-background/10" />
          </div>
        </Reveal>
      </section>

      {/* Details */}
      <section className="py-24 max-w-[1400px] mx-auto px-6 md:px-10">
        <div className="grid grid-cols-1 lg:grid-cols-[1fr_340px] gap-16">
          {/* Left: description */}
          <div>
            <Reveal>
              <h2 className="font-display font-bold text-3xl md:text-4xl text-foreground mb-6 leading-tight">
                The Project
              </h2>
            </Reveal>
            <Reveal delay={0.1}>
              <p className="text-muted text-base leading-relaxed max-w-2xl">{project.longDescription}</p>
            </Reveal>

            {/* Secondary images */}
            <div className="mt-12 grid grid-cols-1 md:grid-cols-2 gap-6">
              {project.images.slice(1).map((src, i) => (
                <Reveal key={i} delay={i * 0.1}>
                  <div className="relative aspect-[4/3] rounded-2xl overflow-hidden img-hover border border-border/40">
                    <Image
                      src={src}
                      alt={`${project.title} ${i + 2}`}
                      fill
                      className="object-cover"
                      sizes="(max-width: 768px) 100vw, 40vw"
                    />
                  </div>
                </Reveal>
              ))}
            </div>
          </div>

          {/* Right: meta sidebar */}
          <Reveal delay={0.2} direction="left">
            <div className="space-y-8 lg:sticky lg:top-28">
              <div className="bg-card rounded-2xl border border-border/40 p-6 space-y-6">
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest mb-2">Client</p>
                  <p className="text-foreground text-sm font-medium">{project.client}</p>
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest mb-2">Services</p>
                  <ul className="space-y-1">
                    {project.services.map(s => (
                      <li key={s} className="text-foreground text-sm flex items-center gap-2">
                        <span className="text-accent text-xs">✦</span> {s}
                      </li>
                    ))}
                  </ul>
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest mb-2">Year</p>
                  <p className="text-foreground text-sm font-medium">{project.year}</p>
                </div>
                <div>
                  <p className="text-muted text-xs uppercase tracking-widest mb-3">Tags</p>
                  <div className="flex flex-wrap gap-2">
                    {project.tags.map(tag => (
                      <span key={tag} className="text-[10px] text-muted border border-border/60 rounded-full px-2.5 py-1 uppercase tracking-wide">
                        {tag}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <Link
                href="/contact"
                className="pill-btn w-full flex items-center justify-center gap-2.5 px-7 py-4 rounded-full bg-accent text-background text-sm font-semibold"
              >
                <span>Start a similar project</span>
                <svg width="13" height="13" viewBox="0 0 14 14" fill="none" className="relative z-10">
                  <path d="M1 7H13M7 1L13 7L7 13" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </Link>
            </div>
          </Reveal>
        </div>
      </section>

      {/* More projects */}
      <section className="py-20 border-t border-border/40">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          <Reveal>
            <h2 className="font-display font-bold text-2xl md:text-3xl text-foreground mb-10">More work</h2>
          </Reveal>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {otherProjects.map((p, i) => (
              <Reveal key={p.id} delay={i * 0.1}>
                <Link href={`/work/${p.slug}`} className="group block bg-card rounded-2xl overflow-hidden border border-border/40 hover:border-accent/30 transition-colors duration-300 img-hover">
                  <div className="relative aspect-video overflow-hidden">
                    <Image
                      src={p.image}
                      alt={p.title}
                      fill
                      className="object-cover transition-transform duration-700 group-hover:scale-105"
                      sizes="33vw"
                    />
                  </div>
                  <div className="p-4">
                    <p className="text-muted text-xs uppercase tracking-widest mb-1">{p.category}</p>
                    <p className="text-foreground font-semibold group-hover:text-accent transition-colors">{p.title}</p>
                  </div>
                </Link>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <CtaSection />
    </>
  )
}
