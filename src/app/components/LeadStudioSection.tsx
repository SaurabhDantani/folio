'use client'

import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import {
  ArrowRight,
  CheckCircle2,
  Clock,
  Mail,
  Send,
  ShieldCheck,
  Sparkles,
  AlertCircle,
} from 'lucide-react'
import { FaWhatsapp } from 'react-icons/fa6'

const SCOPE_OPTIONS = [
  'Full-Stack SaaS / Web App',
  'Web Scraping & Automation',
  'AI & LLM Integration',
  'Custom CRM / Dashboard',
  'Backend & Cloud Scale',
]

const TIMELINE_OPTIONS = [
  'ASAP (1–2 weeks)',
  'This month (2–4 weeks)',
  '1–3 months',
  'Ongoing retainer',
]

const BUDGET_OPTIONS = [
  'Under $2k (Sprint)',
  '$2k – $5k',
  '$5k – $12k',
  '$12k+ / Retainer',
]

type SubmitStatus = 'idle' | 'loading' | 'success' | 'error'

export default function LeadStudioSection() {
  const [selectedScope, setSelectedScope] = useState(SCOPE_OPTIONS[0])
  const [selectedTimeline, setSelectedTimeline] = useState(TIMELINE_OPTIONS[1])
  const [selectedBudget, setSelectedBudget] = useState(BUDGET_OPTIONS[1])
  const [step, setStep] = useState<1 | 2>(1)

  const [name, setName] = useState('')
  const [email, setEmail] = useState('')
  const [phone, setPhone] = useState('')
  const [notes, setNotes] = useState('')
  const [status, setStatus] = useState<SubmitStatus>('idle')
  const [errorMsg, setErrorMsg] = useState('')

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMsg('')

    const compiledMessage = [
      `Scope: ${selectedScope}`,
      `Target Timeline: ${selectedTimeline}`,
      `Estimated Budget: ${selectedBudget}`,
      '',
      'Project Notes:',
      notes.trim() || 'No additional notes provided.',
    ].join('\n')

    try {
      const res = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name,
          email,
          phone,
          service: selectedScope,
          message: compiledMessage,
          source: 'Homepage Lead Studio',
        }),
      })

      const data = await res.json()
      if (!res.ok && !data.success) {
        throw new Error(data.error || 'Could not send brief')
      }

      setStatus('success')
    } catch (err: unknown) {
      setStatus('error')
      setErrorMsg(
        err instanceof Error
          ? err.message
          : 'Unable to submit right now. Please try WhatsApp or email directly.'
      )
    }
  }

  const resetForm = () => {
    setStatus('idle')
    setStep(1)
    setName('')
    setEmail('')
    setPhone('')
    setNotes('')
  }

  return (
    <section
      id="project-studio"
      className="py-24 sm:py-32 relative z-10"
      aria-labelledby="project-studio-heading"
    >
      <div className="container max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="rounded-[2rem] border border-slate-200/90 dark:border-white/10 bg-white/85 dark:bg-[#0b0e14]/85 backdrop-blur-2xl shadow-2xl shadow-slate-900/5 dark:shadow-black/50 overflow-hidden">
          <div className="grid grid-cols-1 lg:grid-cols-12">
            {/* Left Calm Context Column */}
            <div className="lg:col-span-5 p-8 sm:p-10 lg:p-12 border-b lg:border-b-0 lg:border-r border-slate-200/80 dark:border-white/[0.08] flex flex-col justify-between bg-slate-50/70 dark:bg-white/[0.015]">
              <div>
                <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full border border-emerald-500/25 bg-emerald-500/10 text-emerald-700 dark:text-emerald-300 text-xs font-medium mb-6">
                  <span className="w-1.5 h-1.5 rounded-full bg-emerald-500 animate-pulse" />
                  <span>Accepting projects for this month</span>
                </div>

                <h2
                  id="project-studio-heading"
                  className="text-3xl sm:text-4xl font-bold tracking-tight text-slate-900 dark:text-white leading-[1.12] mb-4"
                >
                  Turn your idea into a scoped plan in 60 seconds.
                </h2>

                <p className="text-sm sm:text-base text-slate-600 dark:text-zinc-400 leading-relaxed mb-8">
                  Skip long discovery back-and-forth. Select what you&apos;re building, share a brief note, and I&apos;ll reply with architecture thoughts, timeline, and a clear estimate within 2–4 hours.
                </p>

                {/* Live Selection Summary */}
                <div className="rounded-2xl border border-slate-200/80 dark:border-white/[0.08] bg-white/80 dark:bg-white/[0.025] p-5 space-y-3 text-xs">
                  <div className="font-mono uppercase tracking-wider text-[10px] text-slate-400 dark:text-zinc-500">
                    Current Brief Summary
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-zinc-400">Focus</span>
                    <span className="font-semibold text-slate-900 dark:text-white text-right">
                      {selectedScope}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-zinc-400">Timeline</span>
                    <span className="font-medium text-sky-600 dark:text-sky-300 text-right">
                      {selectedTimeline}
                    </span>
                  </div>
                  <div className="flex items-center justify-between gap-2">
                    <span className="text-slate-500 dark:text-zinc-400">Budget</span>
                    <span className="font-medium text-slate-800 dark:text-zinc-200 text-right">
                      {selectedBudget}
                    </span>
                  </div>
                </div>
              </div>

              <div className="pt-8 mt-8 border-t border-slate-200/80 dark:border-white/[0.08] space-y-3">
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-zinc-400">
                  <Clock className="w-3.5 h-3.5 text-sky-500 shrink-0" />
                  <span>Direct response from Saurabh in 2–4 hours</span>
                </div>
                <div className="flex items-center gap-2 text-xs text-slate-600 dark:text-zinc-400">
                  <ShieldCheck className="w-3.5 h-3.5 text-emerald-500 shrink-0" />
                  <span>100% NDA-friendly · Full source &amp; IP ownership</span>
                </div>
                <div className="flex flex-wrap items-center gap-4 pt-2 text-xs">
                  <a
                    href="https://wa.me/917567358252?text=Hi%20Saurabh%2C%20I%27d%20like%20to%20discuss%20a%20project."
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 font-medium text-emerald-600 dark:text-emerald-400 hover:underline"
                  >
                    <FaWhatsapp className="w-3.5 h-3.5" />
                    <span>WhatsApp Direct</span>
                  </a>
                  <a
                    href="mailto:saurabhdantani09@gmail.com"
                    className="inline-flex items-center gap-1.5 font-medium text-slate-600 dark:text-zinc-300 hover:text-sky-500"
                  >
                    <Mail className="w-3.5 h-3.5" />
                    <span>saurabhdantani09@gmail.com</span>
                  </a>
                </div>
              </div>
            </div>

            {/* Right Interactive 2-Step Configurator */}
            <div className="lg:col-span-7 p-8 sm:p-10 lg:p-12">
              {status === 'success' ? (
                <motion.div
                  initial={{ opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="h-full flex flex-col items-center justify-center text-center py-10 space-y-5"
                >
                  <div className="w-16 h-16 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <div className="space-y-2 max-w-md">
                    <h3 className="text-2xl font-bold text-slate-900 dark:text-white">
                      Brief received, {name || 'thank you'}.
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-zinc-400 leading-relaxed">
                      I&apos;ve received your{' '}
                      <span className="text-slate-900 dark:text-white font-medium">
                        {selectedScope}
                      </span>{' '}
                      brief ({selectedTimeline}). Expect a thoughtful reply at{' '}
                      <span className="text-sky-600 dark:text-sky-400 font-medium">{email}</span>{' '}
                      shortly.
                    </p>
                  </div>
                  <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
                    <a
                      href={`https://wa.me/917567358252?text=${encodeURIComponent(
                        `Hi Saurabh, I just sent a ${selectedScope} brief from your website (${email}).`
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white text-xs font-semibold transition-colors"
                    >
                      <FaWhatsapp className="w-4 h-4" />
                      <span>Continue on WhatsApp</span>
                    </a>
                    <button
                      type="button"
                      onClick={resetForm}
                      className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                    >
                      Send another brief
                    </button>
                  </div>
                </motion.div>
              ) : (
                <div className="space-y-8">
                  {/* Step Indicator */}
                  <div className="flex items-center justify-between border-b border-slate-200/80 dark:border-white/[0.08] pb-4">
                    <div className="flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => setStep(1)}
                        className={`inline-flex items-center gap-2 text-xs font-semibold transition-colors ${
                          step === 1
                            ? 'text-slate-900 dark:text-white'
                            : 'text-slate-400 dark:text-zinc-500 hover:text-slate-700 dark:hover:text-zinc-300'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono ${
                            step === 1
                              ? 'bg-slate-900 dark:bg-white text-white dark:text-black'
                              : 'bg-emerald-500/15 text-emerald-500 border border-emerald-500/30'
                          }`}
                        >
                          {step > 1 ? '✓' : '01'}
                        </span>
                        <span>Project Scope</span>
                      </button>

                      <span className="text-slate-300 dark:text-zinc-700">/</span>

                      <button
                        type="button"
                        onClick={() => setStep(2)}
                        className={`inline-flex items-center gap-2 text-xs font-semibold transition-colors ${
                          step === 2
                            ? 'text-slate-900 dark:text-white'
                            : 'text-slate-400 dark:text-zinc-500 hover:text-slate-700 dark:hover:text-zinc-300'
                        }`}
                      >
                        <span
                          className={`w-6 h-6 rounded-full flex items-center justify-center text-[11px] font-mono ${
                            step === 2
                              ? 'bg-slate-900 dark:bg-white text-white dark:text-black'
                              : 'border border-slate-300 dark:border-white/15 text-slate-500 dark:text-zinc-400'
                          }`}
                        >
                          02
                        </span>
                        <span>Your Details</span>
                      </button>
                    </div>

                    <span className="font-mono text-[11px] text-slate-400 dark:text-zinc-500">
                      Step {step} of 2
                    </span>
                  </div>

                  <AnimatePresence mode="wait">
                    {step === 1 ? (
                      <motion.div
                        key="step-1"
                        initial={{ opacity: 0, x: -10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: 10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-6"
                      >
                        {/* 1. Scope */}
                        <div className="space-y-2.5">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                            1. What are we building?
                          </label>
                          <div className="flex flex-wrap gap-2">
                            {SCOPE_OPTIONS.map((opt) => {
                              const active = selectedScope === opt
                              return (
                                <button
                                  type="button"
                                  key={opt}
                                  onClick={() => setSelectedScope(opt)}
                                  className={`px-3.5 py-2 rounded-xl text-xs font-medium border transition-all ${
                                    active
                                      ? 'bg-slate-900 dark:bg-white text-white dark:text-black border-slate-900 dark:border-white shadow-sm'
                                      : 'bg-slate-100/70 dark:bg-white/[0.03] text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-white/10 hover:border-sky-400/50'
                                  }`}
                                >
                                  {opt}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        {/* 2. Timeline */}
                        <div className="space-y-2.5">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                            2. Target Timeline
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {TIMELINE_OPTIONS.map((tl) => {
                              const active = selectedTimeline === tl
                              return (
                                <button
                                  type="button"
                                  key={tl}
                                  onClick={() => setSelectedTimeline(tl)}
                                  className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border text-left transition-all ${
                                    active
                                      ? 'bg-sky-500/10 dark:bg-sky-400/10 text-sky-700 dark:text-sky-300 border-sky-500/40'
                                      : 'bg-slate-100/70 dark:bg-white/[0.03] text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25'
                                  }`}
                                >
                                  {tl}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        {/* 3. Budget */}
                        <div className="space-y-2.5">
                          <label className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400">
                            3. Estimated Investment
                          </label>
                          <div className="grid grid-cols-2 gap-2">
                            {BUDGET_OPTIONS.map((b) => {
                              const active = selectedBudget === b
                              return (
                                <button
                                  type="button"
                                  key={b}
                                  onClick={() => setSelectedBudget(b)}
                                  className={`px-3.5 py-2.5 rounded-xl text-xs font-medium border text-left transition-all ${
                                    active
                                      ? 'bg-sky-500/10 dark:bg-sky-400/10 text-sky-700 dark:text-sky-300 border-sky-500/40'
                                      : 'bg-slate-100/70 dark:bg-white/[0.03] text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-white/10 hover:border-slate-300 dark:hover:border-white/25'
                                  }`}
                                >
                                  {b}
                                </button>
                              )
                            })}
                          </div>
                        </div>

                        <div className="pt-2">
                          <button
                            type="button"
                            onClick={() => setStep(2)}
                            className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-black font-semibold text-sm hover:opacity-90 transition-all"
                          >
                            <span>Continue to Contact Details</span>
                            <ArrowRight className="w-4 h-4" />
                          </button>
                        </div>
                      </motion.div>
                    ) : (
                      <motion.form
                        key="step-2"
                        onSubmit={handleSubmit}
                        initial={{ opacity: 0, x: 10 }}
                        animate={{ opacity: 1, x: 0 }}
                        exit={{ opacity: 0, x: -10 }}
                        transition={{ duration: 0.2 }}
                        className="space-y-4"
                      >
                        <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                          <div className="space-y-1.5">
                            <label
                              htmlFor="studio-name"
                              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400"
                            >
                              Your Name <span className="text-sky-500">*</span>
                            </label>
                            <input
                              id="studio-name"
                              type="text"
                              required
                              value={name}
                              onChange={(e) => setName(e.target.value)}
                              placeholder="Alex Carter"
                              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-sky-500/35 focus:border-sky-500 transition-all"
                            />
                          </div>
                          <div className="space-y-1.5">
                            <label
                              htmlFor="studio-email"
                              className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400"
                            >
                              Work Email <span className="text-sky-500">*</span>
                            </label>
                            <input
                              id="studio-email"
                              type="email"
                              required
                              value={email}
                              onChange={(e) => setEmail(e.target.value)}
                              placeholder="alex@company.com"
                              className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-sky-500/35 focus:border-sky-500 transition-all"
                            />
                          </div>
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="studio-phone"
                            className="flex items-center justify-between text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400"
                          >
                            <span>Phone / WhatsApp</span>
                            <span className="font-normal normal-case text-slate-400 dark:text-zinc-500">
                              Optional
                            </span>
                          </label>
                          <input
                            id="studio-phone"
                            type="text"
                            value={phone}
                            onChange={(e) => setPhone(e.target.value)}
                            placeholder="+1 (555) 000-0000"
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-sky-500/35 focus:border-sky-500 transition-all"
                          />
                        </div>

                        <div className="space-y-1.5">
                          <label
                            htmlFor="studio-notes"
                            className="block text-xs font-semibold uppercase tracking-wider text-slate-500 dark:text-zinc-400"
                          >
                            Project Goals or Links
                          </label>
                          <textarea
                            id="studio-notes"
                            rows={3}
                            value={notes}
                            onChange={(e) => setNotes(e.target.value)}
                            placeholder={`Briefly describe your ${selectedScope.toLowerCase()} goals, target users, or existing links...`}
                            className="w-full px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-sm text-slate-900 dark:text-white placeholder-slate-400 dark:placeholder-zinc-500 focus:outline-none focus:ring-2 focus:ring-sky-500/35 focus:border-sky-500 transition-all resize-none"
                          />
                        </div>

                        {status === 'error' && (
                          <div className="flex items-center gap-2 p-3 rounded-xl bg-red-500/10 border border-red-500/20 text-red-600 dark:text-red-400 text-xs">
                            <AlertCircle className="w-4 h-4 shrink-0" />
                            <span>{errorMsg}</span>
                          </div>
                        )}

                        <div className="flex flex-wrap items-center gap-3 pt-2">
                          <button
                            type="button"
                            onClick={() => setStep(1)}
                            className="px-4 py-3 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-600 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/5 transition-colors"
                          >
                            ← Back to Scope
                          </button>

                          <button
                            type="submit"
                            disabled={status === 'loading'}
                            className="flex-1 sm:flex-initial inline-flex items-center justify-center gap-2 px-7 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-black font-semibold text-sm hover:opacity-90 disabled:opacity-60 transition-all"
                          >
                            {status === 'loading' ? (
                              <>
                                <span className="w-4 h-4 border-2 border-current border-t-transparent rounded-full animate-spin" />
                                <span>Sending Brief...</span>
                              </>
                            ) : (
                              <>
                                <Sparkles className="w-4 h-4 text-sky-500" />
                                <span>Send Project Brief</span>
                                <Send className="w-3.5 h-3.5" />
                              </>
                            )}
                          </button>
                        </div>
                      </motion.form>
                    )}
                  </AnimatePresence>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
