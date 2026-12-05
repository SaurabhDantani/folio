'use client'

import React, { useEffect, useRef } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import Link from 'next/link'
import {
  CodeXml,
  LayoutDashboard,
  Bot,
  Zap,
  Cloud,
  Radio,
  ArrowRight,
  ArrowUpRight,
} from 'lucide-react'
import { openProjectBrief } from '@/lib/brief-events'

gsap.registerPlugin(ScrollTrigger)

const SERVICES = [
  {
    icon: CodeXml,
    title: 'Full-Stack SaaS & Web Apps',
    description:
      'Production Next.js, React, and TypeScript products built with clean architecture, strong Core Web Vitals, and high-converting UX.',
    bullets: ['Next.js & React architecture', 'Strict TypeScript & clean UI', 'SEO & conversion ready'],
    link: '/services/nextjs-development',
    briefService: 'Full-Stack SaaS / Web App',
  },
  {
    icon: Bot,
    title: 'Web Scraping & Automation',
    description:
      'Resilient Playwright, Puppeteer, and Python extraction pipelines with proxy rotation, retries, and automated CRM sync.',
    bullets: ['Playwright & Python bots', 'Anti-detect & retry queues', 'Scheduled cron pipelines'],
    link: '/services/web-scraping',
    briefService: 'Web Scraping & Automation',
  },
  {
    icon: Zap,
    title: 'Backend Microservices & APIs',
    description:
      'High-throughput REST & microservice backends in NestJS, Node.js, and .NET Core with PostgreSQL, MongoDB, and Redis.',
    bullets: ['NestJS & Node.js APIs', '.NET Core & C# services', 'PostgreSQL, MongoDB & Redis'],
    link: '/services/backend-microservices',
    briefService: 'Backend & Cloud Scale',
  },
  {
    icon: Radio,
    title: 'Real-Time & AI Integrations',
    description:
      'Low-latency Socket.IO live dashboards, voice/LLM automation workflows, and real-time operational alerting.',
    bullets: ['Socket.IO & WebSocket streams', 'OpenAI / Claude integrations', 'Live event processing'],
    link: '/services/real-time-systems',
    briefService: 'AI & LLM Integration',
  },
  {
    icon: LayoutDashboard,
    title: 'Custom CRM & Ops Dashboards',
    description:
      'Internal tools, lead-scoring CRMs, and role-based admin portals engineered for business development and operations teams.',
    bullets: ['Custom lead & BD pipelines', 'RBAC permission matrices', 'Actionable analytics'],
    link: '/services/crm-dashboards',
    briefService: 'Custom CRM / Dashboard',
  },
  {
    icon: Cloud,
    title: 'Cloud & AWS Infrastructure',
    description:
      'Reliable AWS deployments across EC2, RDS, S3, Docker, Nginx, and automated CI/CD so systems stay up under load.',
    bullets: ['AWS EC2, RDS & S3 setup', 'Docker & Nginx reverse proxy', 'Automated CI/CD & backups'],
    link: '/services/cloud-devops',
    briefService: 'Backend & Cloud Scale',
  },
]

const ENGAGEMENT_MODELS = [
  {
    badge: '1–3 Weeks',
    title: 'Automation / MVP Sprint',
    summary:
      'Ideal for scraping pipelines, AI workflow prototypes, or a focused product module shipped fast.',
    service: 'Web Scraping & Automation',
  },
  {
    badge: '4–8 Weeks',
    title: 'End-to-End Product Build',
    summary:
      'Full architecture, frontend, backend APIs, database design, and AWS deployment ready for customers.',
    service: 'Full-Stack SaaS / Web App',
  },
  {
    badge: 'Monthly',
    title: 'Senior Engineering Retainer',
    summary:
      'Dedicated async-first engineering capacity for growing startups and agencies needing reliable velocity.',
    service: 'Backend & Cloud Scale',
  },
]

export default function ServicesSection() {
  const sectionRef = useRef<HTMLElement>(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('[data-service-reveal]', {
        y: 24,
        opacity: 0,
        duration: 0.65,
        stagger: 0.08,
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
      id="services"
      className="py-24 sm:py-32 relative z-10"
      aria-labelledby="services-heading"
    >
      <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div data-service-reveal className="mb-14 max-w-2xl">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400 font-medium mb-3">
            02 / Capabilities &amp; Engagement
          </div>
          <h2
            id="services-heading"
            className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-[-0.025em] leading-[1.1] mb-4"
          >
            End-to-end engineering without agency overhead.
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base leading-relaxed">
            Direct collaboration with the engineer designing your database, writing your APIs, and shipping to production.
          </p>
        </div>

        {/* 3x2 Capabilities Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5 mb-14">
          {SERVICES.map((service) => {
            const Icon = service.icon
            return (
              <div
                key={service.title}
                data-service-reveal
                className="rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-[#0b0e14]/75 backdrop-blur-xl p-7 hover:border-slate-300 dark:hover:border-white/20 transition-all duration-300 flex flex-col justify-between group"
              >
                <div>
                  <div className="w-11 h-11 rounded-2xl bg-slate-100 dark:bg-white/[0.04] border border-slate-200 dark:border-white/10 flex items-center justify-center text-sky-600 dark:text-sky-300 mb-5 group-hover:scale-105 transition-transform">
                    <Icon className="w-5 h-5" />
                  </div>

                  <h3 className="text-lg font-bold text-slate-900 dark:text-white mb-2.5 tracking-tight">
                    {service.title}
                  </h3>

                  <p className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed mb-5">
                    {service.description}
                  </p>
                </div>

                <div>
                  <ul className="space-y-1.5 pt-4 border-t border-slate-200/70 dark:border-white/[0.06] text-xs text-slate-700 dark:text-zinc-300">
                    {service.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-center gap-2">
                        <span className="w-1 h-1 rounded-full bg-sky-500 shrink-0" />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="flex items-center justify-between mt-5 pt-2">
                    <Link
                      href={service.link}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-sky-600 dark:text-sky-400 hover:underline"
                    >
                      <span>Details</span>
                      <ArrowRight className="w-3 h-3" />
                    </Link>
                    <button
                      type="button"
                      onClick={() => openProjectBrief({ service: service.briefService })}
                      className="text-xs font-medium text-slate-500 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white transition-colors"
                    >
                      Scope this →
                    </button>
                  </div>
                </div>
              </div>
            )
          })}
        </div>

        {/* Clear Engagement Models Strip */}
        <div
          data-service-reveal
          className="rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-slate-100/70 dark:bg-white/[0.02] backdrop-blur-xl p-6 sm:p-8"
        >
          <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-2 mb-6">
            <div>
              <div className="font-mono text-[11px] uppercase tracking-widest text-slate-500 dark:text-zinc-400">
                Engagement Models
              </div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mt-1">
                Flexible ways to work together
              </h3>
            </div>
            <span className="text-xs text-slate-500 dark:text-zinc-400">
              Click any model to pre-fill your project brief
            </span>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
            {ENGAGEMENT_MODELS.map((model) => (
              <button
                type="button"
                key={model.title}
                onClick={() =>
                  openProjectBrief({
                    service: model.service,
                    note: `Interested in the "${model.title}" engagement (${model.badge}).`,
                  })
                }
                className="text-left p-5 rounded-2xl border border-slate-200/90 dark:border-white/[0.08] bg-white/90 dark:bg-[#0b0e14]/80 hover:border-sky-500/40 transition-all group flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2 mb-3">
                    <span className="font-mono text-[11px] px-2.5 py-0.5 rounded-full bg-sky-500/10 text-sky-700 dark:text-sky-300 border border-sky-500/20">
                      {model.badge}
                    </span>
                    <ArrowUpRight className="w-4 h-4 text-slate-400 group-hover:text-sky-400 transition-colors" />
                  </div>
                  <div className="font-bold text-base text-slate-900 dark:text-white mb-1.5">
                    {model.title}
                  </div>
                  <p className="text-xs text-slate-600 dark:text-zinc-400 leading-relaxed">
                    {model.summary}
                  </p>
                </div>
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
