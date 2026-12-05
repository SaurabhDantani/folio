'use client'

import { motion } from 'framer-motion'

const TESTIMONIALS = [
  {
    name: 'Jayesh Patel',
    role: 'CEO, Ambit Global Solutions',
    project: 'US-Based Lead Gen & CRM Platform',
    quote:
      '“Saurabh delivered an exceptional CRM and lead generation platform for our US-based BD team. His expertise in web scraping, NestJS, and Next.js made the complex automation workflows seamless.”',
  },
  {
    name: 'Ravi Mehta',
    role: 'Founder, Future Stack Solutions',
    project: 'Real-Time IPO Management System',
    quote:
      '“Working with Saurabh on the real-time IPO management system was outstanding. His Socket.IO and NestJS skills are top-notch, handling concurrent connections with zero lag.”',
  },
  {
    name: 'Priya Sharma',
    role: 'Product Lead, Healthcare SaaS',
    project: 'Medical Credentialing & RCM Platform',
    quote:
      '“Saurabh built our healthcare credentialing backend and automation pipelines from scratch. His Python and Playwright bots cut manual workflow time significantly.”',
  },
]

export default function TestimonialsSection() {
  return (
    <section
      className="py-24 sm:py-32 relative z-10"
      id="proof"
      aria-labelledby="testimonials-heading"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-14 max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400 font-medium mb-3">
            04 / Client Proof
          </div>
          <h2
            id="testimonials-heading"
            className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-[-0.025em] leading-[1.1] mb-4"
          >
            Trusted by founders &amp; teams.
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base">
            Consistent delivery, clean architecture, and calm communication from kickoff to launch.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {TESTIMONIALS.map((t, idx) => (
            <motion.div
              key={t.name}
              initial={{ opacity: 0, y: 16 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: '-40px' }}
              transition={{ duration: 0.45, delay: idx * 0.08 }}
              className="rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-[#0b0e14]/75 backdrop-blur-xl p-8 flex flex-col justify-between"
            >
              <blockquote className="text-sm sm:text-base text-slate-700 dark:text-zinc-300 leading-relaxed mb-8">
                {t.quote}
              </blockquote>

              <div className="pt-4 border-t border-slate-200/70 dark:border-white/[0.06] space-y-1">
                <div className="font-semibold text-slate-900 dark:text-white text-sm">
                  {t.name}
                </div>
                <div className="text-xs text-slate-500 dark:text-zinc-400">
                  {t.role}
                </div>
                <div className="pt-2">
                  <span className="inline-block px-2.5 py-0.5 rounded-full bg-sky-500/10 border border-sky-500/20 text-[11px] font-medium text-sky-700 dark:text-sky-300">
                    {t.project}
                  </span>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}
