'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'

gsap.registerPlugin(ScrollTrigger)

const JOURNEY = [
  {
    index: '01',
    period: 'May 2026 – Present',
    isCurrent: true,
    company: 'Ambit Global Solutions',
    role: 'Senior Full-Stack & Automation Engineer',
    bullets: [
      'Architected a US-Based Lead Generation & CRM Platform using Express.js, Next.js, Playwright, and automated cron pipelines.',
      'Engineered backend microservices for US-Based Medical Credentialing & RCM Software with NestJS, Python, Playwright, and Next.js.',
      'Automated high-volume billing and credentialing workflows across distributed queues.',
    ],
    tags: ['Next.js', 'NestJS', 'Express.js', 'Playwright', 'Python', 'PostgreSQL', 'AWS'],
  },
  {
    index: '02',
    period: '2023 – April 2026',
    isCurrent: false,
    company: 'Future Stack Solutions',
    role: 'Full-Stack Developer & Backend Specialist',
    bullets: [
      'Built a Real-Time IPO Management System using NestJS, Socket.IO, TypeScript, and automated market data processing.',
      'Engineered REST APIs for a Community Management Platform using Node.js, PostgreSQL, TypeORM, React, and Redux Toolkit.',
      'Delivered .NET Core & C# backend services alongside Playwright/Puppeteer scraping bots deployed on AWS EC2, RDS, S3 & Docker.',
    ],
    tags: ['NestJS', 'Socket.IO', '.NET Core', 'C#', 'React', 'Docker', 'AWS'],
  },
  {
    index: '03',
    period: '2020 – 2023',
    isCurrent: false,
    company: 'Government Engineering College, Modasa',
    role: 'B.Tech. in Computer Science and Engineering',
    bullets: [
      'Honors graduate in Computer Science focusing on distributed systems, algorithms, and DBMS.',
      'Built real-time WebSocket and full-stack capstone systems.',
    ],
    tags: ['B.Tech. CSE', 'Algorithms', 'System Design'],
  },
]

export default function JourneySection() {
  const sectionRef = useRef<HTMLElement>(null)
  const lineRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      if (lineRef.current) {
        gsap.fromTo(
          lineRef.current,
          { scaleY: 0, transformOrigin: 'top center' },
          {
            scaleY: 1,
            ease: 'none',
            scrollTrigger: {
              trigger: sectionRef.current,
              start: 'top 70%',
              end: 'bottom 75%',
              scrub: 0.8,
            },
          }
        )
      }

      gsap.from('[data-journey-card]', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.12,
        ease: 'power3.out',
        clearProps: 'transform,opacity',
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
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
      id="experience"
      aria-labelledby="journey-heading"
    >
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="mb-16 max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400 font-medium mb-3">
            03 / Track Record
          </div>
          <h2
            id="journey-heading"
            className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-[-0.025em] leading-[1.1] mb-4"
          >
            Four years shipping production systems.
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base">
            From high-frequency WebSocket platforms to enterprise healthcare and US B2B automation.
          </p>
        </div>

        <div className="relative pl-6 sm:pl-10">
          {/* Static hairline track */}
          <div className="absolute left-2 sm:left-3 top-2 bottom-4 w-px bg-slate-200 dark:bg-white/10" />
          {/* GSAP ScrollTrigger scrubbed progress track */}
          <div
            ref={lineRef}
            className="absolute left-2 sm:left-3 top-2 bottom-4 w-[2px] -translate-x-[0.5px] bg-gradient-to-b from-sky-400 via-sky-500 to-emerald-400"
          />

          <div className="space-y-8">
            {JOURNEY.map((item) => (
              <div
                key={item.company}
                data-journey-card
                className="relative rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-[#0b0e14]/75 backdrop-blur-xl p-6 sm:p-8"
              >
                {/* Node dot */}
                <span
                  className={`absolute -left-[21px] sm:-left-[33px] top-8 w-3 h-3 rounded-full border-2 border-white dark:border-[#07090d] ${
                    item.isCurrent ? 'bg-emerald-500' : 'bg-sky-400'
                  }`}
                />

                <div className="flex flex-wrap items-center justify-between gap-2 mb-3">
                  <span className="font-mono text-xs text-slate-500 dark:text-zinc-400">
                    {item.index} · {item.period}
                  </span>
                  {item.isCurrent && (
                    <span className="px-2.5 py-0.5 rounded-full bg-emerald-500/10 border border-emerald-500/25 text-emerald-600 dark:text-emerald-400 text-[11px] font-medium">
                      Current Role
                    </span>
                  )}
                </div>

                <h3 className="text-xl sm:text-2xl font-bold text-slate-900 dark:text-white tracking-tight">
                  {item.company}
                </h3>
                <p className="text-sm font-medium text-sky-600 dark:text-sky-300 mt-0.5 mb-4">
                  {item.role}
                </p>

                <ul className="space-y-2 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-5 list-disc pl-4">
                  {item.bullets.map((b) => (
                    <li key={b}>{b}</li>
                  ))}
                </ul>

                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-200/70 dark:border-white/[0.06]">
                  {item.tags.map((tag) => (
                    <span
                      key={tag}
                      className="px-2.5 py-0.5 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/60 dark:bg-white/[0.02] text-[11px] text-slate-700 dark:text-zinc-300"
                    >
                      {tag}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
