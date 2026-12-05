'use client'

import React, { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import { Activity, ArrowUpRight } from 'lucide-react'
import Link from 'next/link'
import { projects } from '@/contents/projects'
import { openProjectBrief } from '@/lib/brief-events'

gsap.registerPlugin(ScrollTrigger)

const FILTERS = ['All Featured', 'Full Stack', 'Mobile App'] as const

export default function Projects() {
  const sectionRef = useRef<HTMLElement>(null)
  const [activeFilter, setActiveFilter] = useState<(typeof FILTERS)[number]>('All Featured')

  const featuredProject = projects[0]
  const secondaryPool = projects.slice(1, 6).filter((p) => {
    if (activeFilter === 'All Featured') return true
    return p.category === activeFilter
  })
  const visibleSecondary = secondaryPool.slice(0, 3)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-project-reveal]', {
        y: 28,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 78%',
          once: true,
        },
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="py-24 sm:py-32 relative z-10"
      id="projects"
      aria-labelledby="projects-heading"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div
          data-project-reveal
          className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-14"
        >
          <div>
            <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400 font-medium mb-3">
              01 / Selected Outcomes
            </div>
            <h2
              id="projects-heading"
              className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-[-0.025em] leading-[1.1]"
            >
              Production systems built to last.
            </h2>
          </div>

          <div className="flex flex-wrap items-center gap-2">
            {FILTERS.map((f) => {
              const active = activeFilter === f
              return (
                <button
                  type="button"
                  key={f}
                  onClick={() => setActiveFilter(f)}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium border transition-all ${
                    active
                      ? 'bg-slate-900 dark:bg-white text-white dark:text-black border-slate-900 dark:border-white'
                      : 'border-slate-200/80 dark:border-white/10 bg-white/70 dark:bg-white/[0.02] text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white'
                  }`}
                >
                  {f}
                </button>
              )
            })}
            <Link
              href="/projects"
              className="inline-flex items-center gap-1 px-3.5 py-1.5 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
            >
              <span>All 20+ Projects</span>
              <ArrowUpRight className="w-3.5 h-3.5" />
            </Link>
          </div>
        </div>

        {/* Featured Case Study Split Card */}
        <div
          data-project-reveal
          className="rounded-3xl border border-slate-200/90 dark:border-white/[0.09] bg-white/85 dark:bg-[#0b0e14]/80 backdrop-blur-xl p-6 sm:p-10 mb-8 shadow-sm hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300"
        >
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 items-center">
            {/* Left: Live System Telemetry Mockup */}
            <div className="lg:col-span-7">
              <div className="rounded-2xl border border-slate-800/80 dark:border-white/10 bg-[#090b10] overflow-hidden shadow-2xl">
                <div className="px-4 py-3 border-b border-white/10 bg-white/[0.03] flex items-center gap-3">
                  <div className="flex items-center gap-1.5">
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                    <span className="w-2.5 h-2.5 rounded-full bg-zinc-600" />
                  </div>
                  <div className="flex-1 max-w-xs mx-auto px-3 py-1 rounded-md bg-white/[0.05] border border-white/[0.08] text-[11px] font-mono text-zinc-400 text-center truncate">
                    crm.leadgeneration.app/pipeline
                  </div>
                </div>

                <div className="p-6 space-y-4">
                  <div className="grid grid-cols-3 gap-3">
                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                      <div className="text-[10px] font-mono text-zinc-400 uppercase">
                        Monthly Leads
                      </div>
                      <div className="text-lg font-bold text-white mt-1">1,248</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">+80% faster qual</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                      <div className="text-[10px] font-mono text-zinc-400 uppercase">
                        Workers
                      </div>
                      <div className="text-lg font-bold text-sky-300 mt-1">16 Bots</div>
                      <div className="text-[10px] text-zinc-400 mt-0.5">Playwright + Proxy</div>
                    </div>
                    <div className="p-3.5 rounded-xl bg-white/[0.03] border border-white/[0.07]">
                      <div className="text-[10px] font-mono text-zinc-400 uppercase">
                        Reliability
                      </div>
                      <div className="text-lg font-bold text-white mt-1">99.4%</div>
                      <div className="text-[10px] text-emerald-400 mt-0.5">Retry-safe AWS</div>
                    </div>
                  </div>

                  <div className="p-4 rounded-xl bg-white/[0.02] border border-white/[0.06] space-y-2">
                    <div className="flex items-center justify-between text-xs text-zinc-400 border-b border-white/[0.06] pb-2">
                      <span className="font-medium text-zinc-200">Automated Extraction Stream</span>
                      <span className="text-sky-300 flex items-center gap-1.5 font-mono text-[11px]">
                        <Activity className="w-3 h-3 animate-pulse" />
                        LIVE
                      </span>
                    </div>
                    <div className="font-mono text-[11px] text-zinc-400 space-y-1">
                      <p>
                        <span className="text-emerald-400">[200 OK]</span> Validated 45 B2B prospects across directories
                      </p>
                      <p>
                        <span className="text-sky-300">[SYNC]</span> Deduplicated &amp; committed to PostgreSQL CRM
                      </p>
                      <p>
                        <span className="text-zinc-300">[NOTIFY]</span> Assigned leads to US sales reps via cron
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right: Outcome Narrative & Direct Lead Hook */}
            <div className="lg:col-span-5 space-y-5">
              <div className="flex flex-wrap items-center gap-2">
                <span className="px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/25 text-sky-700 dark:text-sky-300 font-medium text-xs">
                  {featuredProject.metric}
                </span>
                <span className="px-3 py-1 rounded-full bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 text-slate-600 dark:text-zinc-400 text-xs">
                  Featured Case Study
                </span>
              </div>

              <h3 className="text-2xl sm:text-3xl font-bold text-slate-900 dark:text-white tracking-tight">
                {featuredProject.title}
              </h3>

              <div className="space-y-2.5 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                <p>
                  <strong className="text-slate-900 dark:text-zinc-200 font-semibold">Problem:</strong>{' '}
                  {featuredProject.problem}
                </p>
                <p>
                  <strong className="text-slate-900 dark:text-zinc-200 font-semibold">Outcome:</strong>{' '}
                  {featuredProject.result}
                </p>
              </div>

              <div className="flex flex-wrap gap-1.5 pt-1">
                {(featuredProject.technologies || []).slice(0, 6).map((t) => (
                  <span
                    key={t}
                    className="px-2.5 py-1 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/70 dark:bg-white/[0.02] text-[11px] font-medium text-slate-700 dark:text-zinc-300"
                  >
                    {t}
                  </span>
                ))}
              </div>

              <div className="flex flex-wrap items-center gap-4 pt-4 border-t border-slate-200/80 dark:border-white/[0.08]">
                <button
                  type="button"
                  onClick={() =>
                    openProjectBrief({
                      service: 'Custom CRM / Dashboard',
                      note: `Interested in building a system similar to ${featuredProject.title}.`,
                    })
                  }
                  className="inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-black text-xs font-semibold hover:opacity-90 transition-all"
                >
                  <span>Build something similar</span>
                  <ArrowUpRight className="w-3.5 h-3.5" />
                </button>

                <Link
                  href={`/projects/${featuredProject.slug}`}
                  className="inline-flex items-center gap-1 text-xs font-semibold text-slate-600 dark:text-zinc-300 hover:text-sky-500 transition-colors"
                >
                  <span>Read case study</span>
                  <span>↗</span>
                </Link>
              </div>
            </div>
          </div>
        </div>

        {/* Secondary Case Studies Grid */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeFilter}
            initial={{ opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            transition={{ duration: 0.25 }}
            className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6"
          >
            {visibleSecondary.map((p) => (
              <div
                key={p.slug}
                data-project-reveal
                className="rounded-3xl border border-slate-200/90 dark:border-white/[0.09] bg-white/80 dark:bg-[#0b0e14]/75 backdrop-blur-xl p-7 hover:border-slate-300 dark:hover:border-white/20 transition-all flex flex-col justify-between group"
              >
                <div>
                  <div className="flex items-center justify-between mb-4">
                    <span className="px-3 py-1 rounded-full bg-sky-500/10 border border-sky-500/20 text-sky-700 dark:text-sky-300 font-medium text-xs">
                      {p.metric}
                    </span>
                    <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500">
                      {p.category}
                    </span>
                  </div>

                  <h4 className="text-lg font-bold text-slate-900 dark:text-white mb-2.5 tracking-tight group-hover:text-sky-600 dark:group-hover:text-sky-300 transition-colors">
                    {p.title}
                  </h4>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-5 line-clamp-3">
                    {p.result || p.description}
                  </p>
                </div>

                <div>
                  <div className="flex flex-wrap gap-1.5 mb-5 pt-4 border-t border-slate-200/70 dark:border-white/[0.06]">
                    {(p.technologies || []).slice(0, 4).map((tech) => (
                      <span
                        key={tech}
                        className="px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/60 dark:bg-white/[0.02] text-[11px] text-slate-700 dark:text-zinc-300"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between gap-2">
                    <Link
                      href={`/projects/${p.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      <span>Case study</span>
                      <span>↗</span>
                    </Link>
                    <button
                      type="button"
                      onClick={() =>
                        openProjectBrief({
                          service:
                            p.category === 'Mobile App'
                              ? 'Full-Stack SaaS / Web App'
                              : 'AI & LLM Integration',
                          note: `Interested in a build similar to "${p.title}".`,
                        })
                      }
                      className="text-xs font-medium text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      Request similar →
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </motion.div>
        </AnimatePresence>
      </div>
    </section>
  )
}
