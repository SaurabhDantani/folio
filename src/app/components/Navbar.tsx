'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { Bars3Icon, XMarkIcon, SunIcon, MoonIcon } from '@heroicons/react/24/outline'
import { motion, AnimatePresence } from 'framer-motion'
import { useState } from 'react'
import { useTheme } from '../context/ThemeContext'
import { openProjectBrief } from '@/lib/brief-events'

const navItems = [
  { name: 'Work', link: '/#projects' },
  { name: 'Capabilities', link: '/#services' },
  { name: 'About', link: '/about' },
  { name: 'Projects', link: '/projects' },
  { name: 'Blogs', link: '/blogs' },
  { name: 'Resume', link: '/resume.pdf' },
]

export default function Navbar() {
  const pathname = usePathname()
  const [open, setOpen] = useState(false)
  const { theme, toggleTheme } = useTheme()

  return (
    <>
      <header className="fixed top-0 inset-x-0 z-50 border-b border-slate-200/70 dark:border-white/[0.06] bg-white/75 dark:bg-[#07090d]/75 backdrop-blur-xl transition-colors duration-300">
        <div className="container max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 flex items-center justify-between">
          {/* Brand */}
          <Link href="/" className="flex items-center gap-3 group">
            <div className="w-8 h-8 rounded-full border border-slate-300 dark:border-white/15 bg-slate-100 dark:bg-white/[0.04] flex items-center justify-center font-mono font-semibold text-[11px] text-slate-900 dark:text-sky-300 group-hover:border-sky-400/60 transition-colors">
              SD
            </div>
            <div className="flex flex-col leading-tight">
              <span className="font-semibold text-sm text-slate-900 dark:text-white tracking-tight">
                Saurabh Dantani
              </span>
              <span className="text-[11px] text-slate-500 dark:text-zinc-400">
                Systems &amp; Full-Stack Engineer
              </span>
            </div>
          </Link>

          {/* Center Capsule Links */}
          <nav className="hidden md:flex items-center gap-1 px-2.5 py-1 rounded-full border border-slate-200/80 dark:border-white/[0.08] bg-slate-100/60 dark:bg-white/[0.025] backdrop-blur-md">
            {navItems.map((item) => {
              const isActive = pathname === item.link
              const isExternal = item.link.endsWith('.pdf')

              if (isExternal) {
                return (
                  <a
                    key={item.name}
                    href={item.link}
                    download
                    className="px-3.5 py-1.5 rounded-full text-xs font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/[0.06] transition-all"
                  >
                    {item.name}
                  </a>
                )
              }

              return (
                <Link
                  key={item.name}
                  href={item.link}
                  className={`px-3.5 py-1.5 rounded-full text-xs font-medium transition-all ${
                    isActive
                      ? 'text-slate-900 dark:text-white bg-white dark:bg-white/10 font-semibold shadow-xs'
                      : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-200/60 dark:hover:bg-white/[0.06]'
                  }`}
                >
                  {item.name}
                </Link>
              )
            })}
          </nav>

          {/* Right Actions */}
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={toggleTheme}
              aria-label="Toggle dark/light theme"
              className="p-2 rounded-full border border-slate-200 dark:border-white/10 bg-slate-100/80 dark:bg-white/[0.03] text-slate-700 dark:text-zinc-300 hover:border-sky-400/50 transition-all"
            >
              {theme === 'dark' ? (
                <SunIcon className="w-4 h-4 text-amber-300" />
              ) : (
                <MoonIcon className="w-4 h-4 text-slate-700" />
              )}
            </button>

            <button
              type="button"
              onClick={() => openProjectBrief()}
              className="hidden sm:inline-flex items-center gap-1.5 px-4 py-2 rounded-full bg-slate-900 dark:bg-white text-white dark:text-black font-semibold text-xs hover:opacity-90 transition-all"
            >
              <span>Start a Project</span>
              <span className="text-[11px]">↗</span>
            </button>

            <button
              type="button"
              onClick={() => setOpen(true)}
              aria-label="Open navigation menu"
              className="md:hidden p-2 rounded-lg text-slate-700 dark:text-zinc-300 hover:bg-slate-100 dark:hover:bg-white/5 transition"
            >
              <Bars3Icon className="h-6 w-6" />
            </button>
          </div>
        </div>
      </header>

      {/* Mobile Drawer */}
      <AnimatePresence>
        {open && (
          <>
            <motion.div
              className="fixed inset-0 bg-black/60 backdrop-blur-sm z-50 md:hidden"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setOpen(false)}
            />

            <motion.aside
              initial={{ x: '100%' }}
              animate={{ x: 0 }}
              exit={{ x: '100%' }}
              transition={{ type: 'spring', damping: 28, stiffness: 300 }}
              className="fixed z-50 right-0 top-0 h-full w-72 bg-white dark:bg-[#07090d] text-slate-900 dark:text-white p-6 border-l border-slate-200 dark:border-white/10 shadow-2xl flex flex-col justify-between"
            >
              <div>
                <div className="flex items-center justify-between pb-5 border-b border-slate-200 dark:border-white/10">
                  <span className="font-semibold text-sm tracking-tight">Navigation</span>
                  <button
                    type="button"
                    onClick={() => setOpen(false)}
                    aria-label="Close navigation menu"
                    className="p-1 rounded-md text-slate-500 dark:text-zinc-400 hover:bg-slate-100 dark:hover:bg-white/10"
                  >
                    <XMarkIcon className="h-5 w-5" />
                  </button>
                </div>

                <nav className="mt-6 space-y-1.5">
                  {navItems.map((item) => (
                    <Link
                      key={item.link}
                      href={item.link}
                      onClick={() => setOpen(false)}
                      className={`block px-3.5 py-2.5 rounded-xl text-sm font-medium transition-colors ${
                        pathname === item.link
                          ? 'bg-slate-100 dark:bg-white/10 text-slate-900 dark:text-white font-semibold'
                          : 'text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5'
                      }`}
                    >
                      {item.name}
                    </Link>
                  ))}
                  <Link
                    href="/contact"
                    onClick={() => setOpen(false)}
                    className="block px-3.5 py-2.5 rounded-xl text-sm font-medium text-slate-600 dark:text-zinc-400 hover:text-slate-900 dark:hover:text-white hover:bg-slate-50 dark:hover:bg-white/5 transition-colors"
                  >
                    Contact Page
                  </Link>
                </nav>
              </div>

              <div className="pt-6 border-t border-slate-200 dark:border-white/10 space-y-3">
                <button
                  type="button"
                  onClick={toggleTheme}
                  className="w-full flex items-center justify-center gap-2 py-2.5 rounded-xl border border-slate-200 dark:border-white/10 bg-slate-100 dark:bg-white/5 text-xs font-semibold"
                >
                  {theme === 'dark' ? (
                    <>
                      <SunIcon className="w-4 h-4 text-amber-400" />
                      <span>Light Mode</span>
                    </>
                  ) : (
                    <>
                      <MoonIcon className="w-4 h-4 text-slate-700" />
                      <span>Dark Mode</span>
                    </>
                  )}
                </button>

                <button
                  type="button"
                  onClick={() => {
                    setOpen(false)
                    openProjectBrief()
                  }}
                  className="w-full flex items-center justify-center gap-2 py-3 rounded-xl bg-slate-900 dark:bg-white text-white dark:text-black font-semibold text-sm"
                >
                  <span>Start a Project</span>
                  <span>↗</span>
                </button>
              </div>
            </motion.aside>
          </>
        )}
      </AnimatePresence>
    </>
  )
}
