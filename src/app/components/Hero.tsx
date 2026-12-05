'use client'

import Image from 'next/image'
import { motion } from 'framer-motion'
import { ArrowDownRight, ArrowUpRight, MapPin, ShieldCheck } from 'lucide-react'
import { openProjectBrief } from '@/lib/brief-events'

const METRICS = [
  { value: '4+ yrs', label: 'Production engineering' },
  { value: '1,000+', label: 'Monthly leads automated' },
  { value: '2–4 hrs', label: 'Direct response SLA' },
]

export default function Hero() {
  const scrollToStudio = () => {
    const el = document.getElementById('project-studio')
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' })
    } else {
      openProjectBrief()
    }
  }

  return (
    <section className="relative pt-28 pb-16 lg:pt-36 lg:pb-24 min-h-[92vh] flex items-center">
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-8 items-center">
          {/* Left Column: Calm Positioning & Direct Conversion */}
          <motion.div
            initial={{ opacity: 0, y: 18 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: [0.22, 1, 0.36, 1] }}
            className="lg:col-span-7 text-left"
          >
            {/* Availability Indicator */}
            <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full border border-slate-200/90 dark:border-white/10 bg-white/80 dark:bg-white/[0.03] backdrop-blur-md text-xs text-slate-700 dark:text-zinc-300 font-medium mb-7">
              <span className="relative flex h-2 w-2">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span>Available for select freelance &amp; retainer engagements</span>
            </div>

            {/* Primary Display Headline */}
            <h1 className="text-4xl sm:text-6xl lg:text-[4.1rem] font-bold text-slate-900 dark:text-white tracking-[-0.035em] leading-[1.04] mb-6">
              Calm, resilient software built to{' '}
              <span className="text-sky-600 dark:text-sky-300">scale &amp; convert.</span>
            </h1>

            {/* Positioning Copy */}
            <p className="text-base sm:text-lg text-slate-600 dark:text-zinc-400 leading-relaxed mb-8 max-w-2xl font-normal">
              I&apos;m <strong className="text-slate-900 dark:text-white font-semibold">Saurabh Dantani</strong> — a full-stack, automation &amp; AI engineer based in Ahmedabad, working remotely worldwide. I design and ship{' '}
              <span className="text-slate-800 dark:text-zinc-200 font-medium">
                Next.js SaaS platforms, NestJS/.NET microservices, and Playwright data pipelines
              </span>{' '}
              built for real production loads.
            </p>

            {/* Primary Conversion Row */}
            <div className="flex flex-wrap items-center gap-3.5 mb-12">
              <button
                type="button"
                onClick={scrollToStudio}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full bg-slate-900 dark:bg-white text-white dark:text-black font-semibold text-sm hover:opacity-90 transition-all shadow-lg shadow-slate-900/10 dark:shadow-white/5"
              >
                <span>Scope Your Project</span>
                <ArrowDownRight className="w-4 h-4" />
              </button>

              <button
                type="button"
                onClick={() => openProjectBrief()}
                className="inline-flex items-center gap-2 px-6 py-3.5 rounded-full border border-slate-300/80 dark:border-white/15 bg-white/80 dark:bg-white/[0.03] hover:bg-slate-100 dark:hover:bg-white/[0.08] text-slate-800 dark:text-zinc-100 font-medium text-sm backdrop-blur-md transition-all"
              >
                <span>Quick 30s Brief</span>
                <ArrowUpRight className="w-4 h-4 text-sky-500" />
              </button>

              <a
                href="#projects"
                className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-semibold text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors"
              >
                <span>Selected outcomes</span>
                <span>↓</span>
              </a>
            </div>

            {/* Restrained 3-Metric Proof Strip */}
            <div className="grid grid-cols-3 gap-4 sm:gap-8 pt-7 border-t border-slate-200/80 dark:border-white/[0.08] max-w-xl">
              {METRICS.map((m) => (
                <div key={m.label}>
                  <div className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                    {m.value}
                  </div>
                  <div className="text-[11px] sm:text-xs text-slate-500 dark:text-zinc-400 mt-1">
                    {m.label}
                  </div>
                </div>
              ))}
            </div>
          </motion.div>

          {/* Right Column: Open Stage for 3D Three.js Sculpture + Subtle Studio Tag */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ duration: 0.7, delay: 0.15 }}
            className="lg:col-span-5 relative min-h-[300px] sm:min-h-[360px] lg:min-h-[470px] flex flex-col justify-between pointer-events-none"
          >
            {/* Minimal top architectural coordinate badge */}
            <div className="flex justify-end">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-slate-200/70 dark:border-white/[0.08] bg-white/60 dark:bg-white/[0.02] backdrop-blur-md text-[11px] font-mono text-slate-500 dark:text-zinc-400">
                <span className="w-1.5 h-1.5 rounded-full bg-sky-400" />
                <span>3D CORE · SCROLL SYNCED</span>
              </div>
            </div>

            {/* Bottom floating identity anchor (does not obscure 3D center) */}
            <div className="pointer-events-auto mt-auto flex justify-center lg:justify-end">
              <div className="w-full max-w-xs p-3.5 rounded-2xl border border-slate-200/80 dark:border-white/10 bg-white/80 dark:bg-[#0b0e14]/80 backdrop-blur-xl shadow-lg shadow-slate-900/5 dark:shadow-black/30 flex items-center gap-3.5">
                <div className="relative w-11 h-11 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-white/15">
                  <Image
                    src="/image_1.jpeg"
                    alt="Saurabh Dantani"
                    fill
                    priority
                    sizes="44px"
                    className="object-cover object-top"
                  />
                </div>
                <div className="min-w-0 flex-1">
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-xs font-semibold text-slate-900 dark:text-white truncate">
                      Saurabh Dantani
                    </span>
                    <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  </div>
                  <div className="flex items-center gap-1 text-[11px] text-slate-500 dark:text-zinc-400 mt-0.5">
                    <MapPin className="w-3 h-3 text-sky-500 shrink-0" />
                    <span className="truncate">Ahmedabad · Remote Worldwide</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
