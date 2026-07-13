import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaBars, FaTimes, FaSun, FaMoon, FaGlobe } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

const sectionToNavMap = {
  home: 'home',
  about: 'about',
  skills: 'about',
  projects: 'projects',
  experience: 'experience',
  education: 'about',
  organization: 'about',
  certificates: 'about',
  contact: 'contact'
}

const getNavbarOffset = () => {
  if (window.innerWidth >= 1024) return 72
  if (window.innerWidth >= 768) return 64
  return 56
}

const Navbar = ({ darkMode, setDarkMode }) => {
  const { t, i18n } = useTranslation()

  const [scrolled, setScrolled] = useState(false)
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false)
  const [activeSection, setActiveSection] = useState('home')

  const navItems = [
    { id: 'home', label: t('navbar.home') },
    { id: 'about', label: t('navbar.about') },
    { id: 'projects', label: t('navbar.projects') },
    { id: 'experience', label: t('navbar.experience') },
    { id: 'contact', label: t('navbar.contact') }
  ]

  const changeLanguage = (lng) => {
    i18n.changeLanguage(lng)
  }

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 20)
    handleScroll()
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const handleResize = () => {
      if (window.innerWidth >= 768) {
        setMobileMenuOpen(false)
      }
    }

    window.addEventListener('resize', handleResize)
    return () => window.removeEventListener('resize', handleResize)
  }, [])

  useEffect(() => {
    const observedIds = Object.keys(sectionToNavMap)
    const observer = new IntersectionObserver(
      (entries) => {
        const visibleEntries = entries
          .filter((entry) => entry.isIntersecting)
          .sort((a, b) => b.intersectionRatio - a.intersectionRatio)

        if (visibleEntries.length > 0) {
          const currentId = visibleEntries[0].target.id
          setActiveSection(sectionToNavMap[currentId] || 'home')
        }
      },
      {
        threshold: [0.2, 0.35, 0.6],
        rootMargin: '-20% 0px -55% 0px'
      }
    )

    observedIds.forEach((id) => {
      const element = document.getElementById(id)
      if (element) observer.observe(element)
    })

    return () => observer.disconnect()
  }, [])

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (!element) return

    const top = element.getBoundingClientRect().top + window.pageYOffset - getNavbarOffset() + 1

    window.scrollTo({
      top,
      behavior: 'smooth'
    })

    setActiveSection(id)
    setMobileMenuOpen(false)
  }

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 h-14 md:h-16 lg:h-[72px] transition-all duration-300 ${
        scrolled
          ? 'bg-white/50 dark:bg-slate-950/50 backdrop-blur-3xl border-b border-slate-200/30 dark:border-slate-800/30 shadow-[0_8px_30px_rgba(15,23,42,0.12)]'
          : 'bg-white/20 dark:bg-slate-950/20 backdrop-blur-2xl border-b border-slate-200/20 dark:border-slate-800/20'
      }`}
      role="navigation"
      aria-label="Main navigation"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 lg:px-12 h-full flex items-center justify-between">
        <motion.button
          type="button"
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          onClick={() => scrollToSection('home')}
          className="text-lg md:text-xl font-semibold tracking-tight bg-gradient-to-r from-primary to-dark bg-clip-text text-transparent dark:from-blue-400 dark:to-blue-600"
          aria-label="Go to Home section"
        >
          {t('navbar.portfolio')}
        </motion.button>

        <div className="hidden md:flex items-center gap-3 lg:gap-4">
          <ul className="flex items-center gap-1 rounded-full border border-slate-200/40 dark:border-slate-800/40 bg-white/40 dark:bg-slate-900/40 backdrop-blur-3xl px-2 py-2 shadow-md">
            {navItems.map((item, idx) => {
              const isActive = activeSection === item.id

              return (
                <motion.li
                  key={item.id}
                  initial={{ opacity: 0, y: -10 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: idx * 0.04 }}
                >
                  <button
                    type="button"
                    onClick={() => scrollToSection(item.id)}
                    className={`rounded-full px-4 py-2 text-sm font-medium transition-all ${
                      isActive
                        ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900 shadow-sm'
                        : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                    }`}
                    aria-current={isActive ? 'page' : undefined}
                    aria-label={`Navigate to ${item.label} section`}
                  >
                    {item.label}
                  </button>
                </motion.li>
              )
            })}
          </ul>

          <div className="flex items-center gap-2">
            <div className="flex items-center gap-1 rounded-full border border-slate-200/40 bg-white/40 dark:border-slate-800/40 dark:bg-slate-900/40 backdrop-blur-3xl px-2 py-2 shadow-md">
              <button
                onClick={() => changeLanguage('id')}
                className={`px-2 py-1 rounded-full text-sm font-medium transition-all ${
                  i18n.language === 'id'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                🇮🇩 ID
              </button>
              <button
                onClick={() => changeLanguage('en')}
                className={`px-2 py-1 rounded-full text-sm font-medium transition-all ${
                  i18n.language === 'en'
                    ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                    : 'text-slate-600 hover:text-slate-900 dark:text-slate-300 dark:hover:text-white'
                }`}
              >
                🇺🇸 EN
              </button>
            </div>

            <motion.button
              type="button"
              whileHover={{ scale: 1.05 }}
              whileTap={{ scale: 0.96 }}
              onClick={() => setDarkMode(!darkMode)}
              className="flex h-10 w-10 items-center justify-center rounded-full border border-slate-200/40 bg-white/40 text-textPrimary shadow-md backdrop-blur-3xl transition-colors dark:border-slate-800/40 dark:bg-slate-900/40 dark:text-white"
              aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
            >
              {darkMode ? <FaSun className="text-sm" /> : <FaMoon className="text-sm" />}
            </motion.button>
          </div>
        </div>

        <div className="md:hidden flex items-center gap-2">
          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setDarkMode(!darkMode)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/40 bg-white/40 text-textPrimary shadow-md backdrop-blur-3xl dark:border-slate-800/40 dark:bg-slate-900/40 dark:text-white"
            aria-label={darkMode ? 'Switch to light mode' : 'Switch to dark mode'}
          >
            {darkMode ? <FaSun className="text-sm" /> : <FaMoon className="text-sm" />}
          </motion.button>

          <motion.button
            type="button"
            whileTap={{ scale: 0.96 }}
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            className="flex h-9 w-9 items-center justify-center rounded-full border border-slate-200/40 bg-white/40 text-slate-900 shadow-md backdrop-blur-3xl dark:border-slate-800/40 dark:bg-slate-900/40 dark:text-white"
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
          >
            {mobileMenuOpen ? <FaTimes className="text-sm" /> : <FaBars className="text-sm" />}
          </motion.button>
        </div>
      </div>

      <AnimatePresence>
        {mobileMenuOpen && (
          <motion.div
            initial={{ opacity: 0, y: -12 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -12 }}
            transition={{ duration: 0.2 }}
            className="md:hidden px-4 pt-2"
          >
            <div className="rounded-[28px] border border-slate-200/40 bg-white/60 p-2 shadow-[0_18px_50px_rgba(15,23,42,0.2)] backdrop-blur-3xl dark:border-slate-800/40 dark:bg-slate-950/60">
              <div className="flex flex-col gap-1">
                {navItems.map((item) => {
                  const isActive = activeSection === item.id

                  return (
                    <motion.button
                      key={item.id}
                      type="button"
                      whileTap={{ scale: 0.98 }}
                      onClick={() => scrollToSection(item.id)}
                      className={`flex items-center justify-between rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all ${
                        isActive
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                      }`}
                      aria-current={isActive ? 'page' : undefined}
                    >
                      <span>{item.label}</span>
                      <span className={`h-2 w-2 rounded-full ${isActive ? 'bg-current opacity-100' : 'bg-slate-300 opacity-60 dark:bg-slate-700'}`} />
                    </motion.button>
                  )
                })}

                <div className="pt-2 border-t border-slate-200/30 dark:border-slate-800/30">
                  <div className="flex items-center gap-2 px-4 py-3 text-sm font-medium text-slate-600 dark:text-slate-300">
                    <FaGlobe className="text-sm" />
                    {t('language.label')}
                  </div>
                  <div className="flex flex-col gap-1 px-2">
                    <button
                      onClick={() => {
                        changeLanguage('id')
                        setMobileMenuOpen(false)
                      }}
                      className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all ${
                        i18n.language === 'id'
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                      }`}
                    >
                      🇮🇩 {t('language.id')}
                    </button>
                    <button
                      onClick={() => {
                        changeLanguage('en')
                        setMobileMenuOpen(false)
                      }}
                      className={`flex items-center gap-2 rounded-2xl px-4 py-3 text-left text-sm font-medium transition-all ${
                        i18n.language === 'en'
                          ? 'bg-slate-900 text-white dark:bg-white dark:text-slate-900'
                          : 'text-slate-600 hover:bg-slate-100 hover:text-slate-900 dark:text-slate-300 dark:hover:bg-slate-900 dark:hover:text-white'
                      }`}
                    >
                      🇺🇸 {t('language.en')}
                    </button>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  )
}

export default Navbar
