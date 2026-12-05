'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { ChevronDown } from 'lucide-react'

const FAQS = [
  {
    question: 'Are you available for freelance work or retainers?',
    answer:
      'Yes. I take on select freelance sprints, end-to-end product builds, and monthly engineering retainers for startups, agencies, and businesses across the US, UK, UAE, and India.',
  },
  {
    question: 'What is your typical project timeline?',
    answer:
      'Focused web scraping pipelines or automation sprints ship in 1 to 3 weeks. Full-stack SaaS MVPs, custom CRMs, or real-time WebSocket platforms typically take 4 to 8 weeks.',
  },
  {
    question: 'How do you structure pricing and ownership?',
    answer:
      'Fixed milestone pricing for clearly scoped builds, or predictable weekly/monthly retainers for evolving products. You retain 100% ownership of all source code, repositories, and IP.',
  },
  {
    question: 'How do you handle remote communication across time zones?',
    answer:
      'Based in Ahmedabad, India (IST), I work async-first via Slack, GitHub, Loom walkthroughs, and scheduled Google Meet checkpoints with overlapping hours for US, UK, and UAE teams.',
  },
  {
    question: 'Do you handle deployment and post-launch support?',
    answer:
      'Yes. Every build can include production deployment on AWS (EC2, RDS, S3), Docker/Nginx configuration, automated backups, and ongoing maintenance retainers.',
  },
]

const faqSchema = {
  '@context': 'https://schema.org',
  '@type': 'FAQPage',
  mainEntity: FAQS.map((faq) => ({
    '@type': 'Question',
    name: faq.question,
    acceptedAnswer: {
      '@type': 'Answer',
      text: faq.answer,
    },
  })),
}

export default function FAQSection() {
  const [openIndex, setOpenIndex] = useState<number | null>(0)

  return (
    <section className="py-20 sm:py-28 relative z-10" id="faq" aria-labelledby="faq-heading">
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(faqSchema) }}
      />
      <div className="container max-w-4xl mx-auto px-4 sm:px-6">
        <div className="mb-12">
          <div className="font-mono text-[11px] uppercase tracking-[0.2em] text-sky-600 dark:text-sky-400 font-medium mb-3">
            05 / FAQ
          </div>
          <h2
            id="faq-heading"
            className="text-3xl sm:text-5xl font-bold text-slate-900 dark:text-white tracking-[-0.025em] mb-3"
          >
            Straight answers.
          </h2>
          <p className="text-slate-600 dark:text-zinc-400 text-sm sm:text-base">
            Clear expectations on scope, timelines, and working together.
          </p>
        </div>

        <div className="rounded-3xl border border-slate-200/90 dark:border-white/[0.08] bg-white/80 dark:bg-[#0b0e14]/75 backdrop-blur-xl px-6 sm:px-8 divide-y divide-slate-200/80 dark:divide-white/[0.08]">
          {FAQS.map((faq, index) => {
            const isOpen = openIndex === index
            return (
              <div key={faq.question} className="py-4">
                <button
                  type="button"
                  onClick={() => setOpenIndex(isOpen ? null : index)}
                  className="w-full py-2 text-left flex items-center justify-between gap-4 font-semibold text-slate-900 dark:text-white text-sm sm:text-base hover:text-sky-600 dark:hover:text-sky-300 transition-colors"
                  aria-expanded={isOpen}
                >
                  <span>{faq.question}</span>
                  <ChevronDown
                    className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-300 ${
                      isOpen ? 'rotate-180 text-sky-500' : ''
                    }`}
                  />
                </button>

                <AnimatePresence>
                  {isOpen && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.22, ease: 'easeInOut' }}
                      className="overflow-hidden"
                    >
                      <p className="pt-2 pb-3 text-xs sm:text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                        {faq.answer}
                      </p>
                    </motion.div>
                  )}
                </AnimatePresence>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
