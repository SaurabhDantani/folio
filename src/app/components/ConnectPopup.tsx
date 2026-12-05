'use client'

import { useState, useEffect, useCallback, useId } from 'react'
import Image from 'next/image'
import { motion, AnimatePresence } from 'framer-motion'
import {
  X,
  Send,
  CheckCircle2,
  Mail,
  Clock,
  AlertCircle,
  ArrowUpRight,
} from 'lucide-react'
import { FaWhatsapp, FaLinkedinIn } from 'react-icons/fa6'
import { OPEN_BRIEF_EVENT, ProjectBriefPayload } from '@/lib/brief-events'

interface FormData {
  name: string
  email: string
  phone: string
  service: string
  message: string
}

type FormStatus = 'idle' | 'loading' | 'success' | 'error'

const SERVICE_OPTIONS = [
  'Full-Stack SaaS / Web App',
  'Web Scraping & Automation',
  'AI & LLM Integration',
  'Custom CRM / Dashboard',
  'Backend & Cloud Scale',
]

export default function ConnectPopup() {
  const titleId = useId()
  const descId = useId()

  const [isOpen, setIsOpen] = useState(false)
  const [status, setStatus] = useState<FormStatus>('idle')
  const [errorMessage, setErrorMessage] = useState('')
  const [selectedService, setSelectedService] = useState(SERVICE_OPTIONS[0])

  const [formData, setFormData] = useState<FormData>({
    name: '',
    email: '',
    phone: '',
    service: SERVICE_OPTIONS[0],
    message: '',
  })

  // Listen for calm programmatic triggers (e.g. "Start a Project" / "Build similar")
  useEffect(() => {
    const handleOpenEvent = (e: Event) => {
      const custom = e as CustomEvent<ProjectBriefPayload | undefined>
      const detail = custom.detail
      if (detail?.service) {
        setSelectedService(detail.service)
      }
      if (detail?.note) {
        setFormData((prev) => ({
          ...prev,
          service: detail.service || prev.service,
          message: detail.note || prev.message,
        }))
      }
      if (status === 'success') {
        setStatus('idle')
      }
      setIsOpen(true)
    }

    window.addEventListener(OPEN_BRIEF_EVENT, handleOpenEvent)
    return () => window.removeEventListener(OPEN_BRIEF_EVENT, handleOpenEvent)
  }, [status])

  const handleClose = useCallback(() => {
    setIsOpen(false)
  }, [])

  const handleKeyDown = useCallback(
    (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        handleClose()
      }
    },
    [handleClose]
  )

  useEffect(() => {
    if (isOpen) {
      window.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    } else {
      document.body.style.overflow = ''
    }
    return () => {
      window.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [isOpen, handleKeyDown])

  const handleManualOpen = () => {
    if (status === 'success') {
      setStatus('idle')
    }
    setIsOpen(true)
  }

  const handleChange = (
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = e.target
    setFormData((prev) => ({ ...prev, [name]: value }))
  }

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault()
    setStatus('loading')
    setErrorMessage('')

    try {
      const response = await fetch('/api/contact', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          ...formData,
          service: selectedService,
          source: 'Quick Brief Drawer',
        }),
      })

      const data = await response.json()
      if (!response.ok && !data.success) {
        throw new Error(data.error || 'Failed to submit inquiry')
      }

      setStatus('success')
    } catch (err: unknown) {
      setStatus('error')
      setErrorMessage(
        err instanceof Error
          ? err.message
          : 'Something went wrong. Please try again or reach out on WhatsApp.'
      )
    }
  }

  return (
    <>
      {/* Calm Persistent Bottom-Left Brief Dock (no auto-hijack popup) */}
      <AnimatePresence>
        {!isOpen && (
          <motion.div
            initial={{ opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 16 }}
            transition={{ duration: 0.25 }}
            className="fixed bottom-6 left-6 z-40"
          >
            <button
              type="button"
              onClick={handleManualOpen}
              className="group flex items-center gap-3 px-4 py-2.5 rounded-full bg-white/90 dark:bg-[#0e121a]/90 text-slate-900 dark:text-zinc-100 border border-slate-200/90 dark:border-white/12 shadow-lg shadow-slate-900/5 dark:shadow-black/40 hover:border-sky-500/40 backdrop-blur-xl transition-all duration-300"
              aria-label="Open Quick Project Brief"
            >
              <span className="relative flex h-2 w-2 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-emerald-400 opacity-75" />
                <span className="relative inline-flex rounded-full h-2 w-2 bg-emerald-500" />
              </span>
              <span className="text-xs font-semibold tracking-tight">
                Start a Project
              </span>
              <ArrowUpRight className="w-3.5 h-3.5 text-slate-400 group-hover:text-sky-400 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-all" />
            </button>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Slide-Over Project Brief Drawer */}
      <AnimatePresence>
        {isOpen && (
          <div
            className="fixed inset-0 z-50 flex justify-end"
            role="dialog"
            aria-modal="true"
            aria-labelledby={titleId}
            aria-describedby={descId}
          >
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={{ duration: 0.2 }}
              onClick={handleClose}
              className="fixed inset-0 bg-slate-950/60 dark:bg-black/75 backdrop-blur-sm"
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', stiffness: 320, damping: 32 }}
              className="relative z-10 w-full max-w-md h-full overflow-y-auto bg-white dark:bg-[#0b0e14] text-slate-900 dark:text-zinc-100 border-l border-slate-200 dark:border-white/10 shadow-2xl p-6 sm:p-8 flex flex-col justify-between"
            >
              <div>
                {/* Header */}
                <div className="flex items-start justify-between gap-4 pb-5 border-b border-slate-200/80 dark:border-white/10">
                  <div className="flex items-center gap-3">
                    <div className="relative w-10 h-10 rounded-xl overflow-hidden shrink-0 border border-slate-200 dark:border-white/15">
                      <Image
                        src="/profileImg.jpg"
                        alt="Saurabh Dantani"
                        fill
                        className="object-cover"
                      />
                    </div>
                    <div>
                      <div className="flex items-center gap-2">
                        <span className="font-bold text-sm text-slate-900 dark:text-white">
                          Saurabh Dantani
                        </span>
                        <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded-full text-[10px] font-medium bg-emerald-500/10 text-emerald-600 dark:text-emerald-400 border border-emerald-500/20">
                          Available
                        </span>
                      </div>
                      <p className="text-[11px] text-slate-500 dark:text-zinc-400 flex items-center gap-1 mt-0.5">
                        <Clock className="w-3 h-3" />
                        <span>Replies within 2–4 hours</span>
                      </p>
                    </div>
                  </div>

                  <button
                    type="button"
                    onClick={handleClose}
                    className="p-2 rounded-xl text-slate-400 hover:text-slate-700 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-white/10 transition-colors"
                    aria-label="Close project brief"
                  >
                    <X className="w-4 h-4" />
                  </button>
                </div>

                {status === 'success' ? (
                  <motion.div
                    initial={{ opacity: 0, y: 8 }}
                    animate={{ opacity: 1, y: 0 }}
                    className="py-12 text-center space-y-4"
                  >
                    <div className="mx-auto w-14 h-14 rounded-2xl bg-emerald-500/15 border border-emerald-500/30 flex items-center justify-center text-emerald-500">
                      <CheckCircle2 className="w-7 h-7" />
                    </div>
                    <h3 className="text-xl font-bold text-slate-900 dark:text-white">
                      Brief Received
                    </h3>
                    <p className="text-sm text-slate-600 dark:text-zinc-400">
                      Thanks, <strong className="text-slate-900 dark:text-white">{formData.name}</strong>. I&apos;ll review your {selectedService} notes and reply shortly.
                    </p>
                    <div className="pt-4 flex flex-col gap-2.5">
                      <a
                        href="https://wa.me/917567358252?text=Hi%20Saurabh%2C%20I%20just%20submitted%20a%20project%20brief%20on%20your%20site."
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-xl bg-emerald-600 hover:bg-emerald-500 text-white font-semibold text-xs transition-colors"
                      >
                        <FaWhatsapp className="w-4 h-4" />
                        <span>Chat on WhatsApp</span>
                      </a>
                      <button
                        type="button"
                        onClick={handleClose}
                        className="px-5 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 text-xs font-semibold text-slate-700 dark:text-zinc-300"
                      >
                        Close Drawer
                      </button>
                    </div>
                  </motion.div>
                ) : (
                  <div className="pt-6 space-y-5">
                    <div>
                      <h3
                        id={titleId}
                        className="text-xl font-bold text-slate-900 dark:text-white tracking-tight"
                      >
                        Quick Project Brief
                      </h3>
                      <p
                        id={descId}
                        className="text-xs sm:text-sm text-slate-600 dark:text-zinc-400 mt-1"
                      >
                        Share your goal and timeline. No obligation, no sales fluff.
                      </p>
                    </div>

                    <div className="space-y-2">
                      <label className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider block">
                        Area of Focus
                      </label>
                      <div className="flex flex-wrap gap-1.5">
                        {SERVICE_OPTIONS.map((srv) => (
                          <button
                            type="button"
                            key={srv}
                            onClick={() => setSelectedService(srv)}
                            className={`text-xs px-3 py-1.5 rounded-lg border font-medium transition-all ${
                              selectedService === srv
                                ? 'bg-slate-900 dark:bg-white text-white dark:text-black border-slate-900 dark:border-white'
                                : 'bg-slate-100/80 dark:bg-white/[0.04] text-slate-700 dark:text-zinc-300 border-slate-200 dark:border-white/10 hover:border-sky-400/50'
                            }`}
                          >
                            {srv}
                          </button>
                        ))}
                      </div>
                    </div>

                    <form onSubmit={handleSubmit} className="space-y-3.5">
                      <div>
                        <label
                          htmlFor="drawer-name"
                          className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider block mb-1"
                        >
                          Name *
                        </label>
                        <input
                          id="drawer-name"
                          type="text"
                          name="name"
                          required
                          value={formData.name}
                          onChange={handleChange}
                          placeholder="Alex Carter"
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/35 focus:border-sky-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="drawer-email"
                          className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider block mb-1"
                        >
                          Email *
                        </label>
                        <input
                          id="drawer-email"
                          type="email"
                          name="email"
                          required
                          value={formData.email}
                          onChange={handleChange}
                          placeholder="alex@company.com"
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/35 focus:border-sky-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="drawer-phone"
                          className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider block mb-1"
                        >
                          Phone / WhatsApp (Optional)
                        </label>
                        <input
                          id="drawer-phone"
                          type="text"
                          name="phone"
                          value={formData.phone}
                          onChange={handleChange}
                          placeholder="+1 (555) 000-0000"
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/35 focus:border-sky-500"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="drawer-message"
                          className="text-[11px] font-semibold text-slate-500 dark:text-zinc-400 uppercase tracking-wider block mb-1"
                        >
                          Project Summary *
                        </label>
                        <textarea
                          id="drawer-message"
                          name="message"
                          required
                          rows={3}
                          value={formData.message}
                          onChange={handleChange}
                          placeholder="What are we building, and what's your ideal timeline?"
                          className="w-full px-3.5 py-2.5 text-sm rounded-xl border border-slate-200 dark:border-white/10 bg-slate-50 dark:bg-white/[0.03] text-slate-900 dark:text-white focus:outline-none focus:ring-2 focus:ring-sky-500/35 focus:border-sky-500 resize-none"
                        />
                      </div>

                      {status === 'error' && (
                        <div className="flex items-center gap-2 p-2.5 rounded-xl bg-red-500/10 border border-red-500/20 text-red-500 text-xs">
                          <AlertCircle className="w-4 h-4 shrink-0" />
                          <span>{errorMessage}</span>
                        </div>
                      )}

                      <button
                        type="submit"
                        disabled={status === 'loading'}
                        className="w-full py-3 px-4 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-black font-semibold text-sm hover:opacity-90 disabled:opacity-60 transition-all flex items-center justify-center gap-2"
                      >
                        {status === 'loading' ? (
                          <span>Sending...</span>
                        ) : (
                          <>
                            <span>Send Brief</span>
                            <Send className="w-3.5 h-3.5" />
                          </>
                        )}
                      </button>
                    </form>
                  </div>
                )}
              </div>

              <div className="pt-6 mt-6 border-t border-slate-200/80 dark:border-white/10 flex items-center justify-between text-xs text-slate-500 dark:text-zinc-400">
                <div className="flex items-center gap-4">
                  <a
                    href="https://wa.me/917567358252"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-emerald-500 transition-colors"
                  >
                    <FaWhatsapp className="w-3.5 h-3.5 text-emerald-500" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href="mailto:saurabhdantani09@gmail.com"
                    className="flex items-center gap-1.5 hover:text-sky-500 transition-colors"
                  >
                    <Mail className="w-3.5 h-3.5 text-sky-500" />
                    <span>Email</span>
                  </a>
                  <a
                    href="https://www.linkedin.com/in/saurabh-dantani-profile/"
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-center gap-1.5 hover:text-sky-400 transition-colors"
                  >
                    <FaLinkedinIn className="w-3.5 h-3.5 text-sky-400" />
                    <span>LinkedIn</span>
                  </a>
                </div>
              </div>
            </motion.aside>
          </div>
        )}
      </AnimatePresence>
    </>
  )
}
