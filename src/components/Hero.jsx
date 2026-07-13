import { motion } from 'framer-motion'
import { FaArrowRight, FaDownload, FaEnvelope, FaGithub, FaLinkedin, FaWhatsapp } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'
import profileImage from "../assets/images/Profile.png";

const Hero = () => {
  const { t } = useTranslation()

  const scrollToSection = (id) => {
    const element = document.getElementById(id)
    if (element) element.scrollIntoView({ behavior: 'smooth' })
  }

  return (
    <section id="home" className="min-h-[100svh] flex items-center relative overflow-hidden pt-24 md:pt-28 lg:pt-32">
      {/* Animated Background Blobs */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        <motion.div
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
          }}
          transition={{ duration: 20, repeat: Infinity, ease: 'easeInOut' }}
          className="absolute top-20 left-10 w-72 h-72 bg-primary/10 rounded-full blur-3xl hidden sm:block"
        />
        <motion.div
          animate={{
            x: [0, -50, 0],
            y: [0, -30, 0],
          }}
          transition={{ duration: 25, repeat: Infinity, ease: 'easeInOut', delay: 1 }}
          className="absolute bottom-20 right-10 w-96 h-96 bg-dark/10 rounded-full blur-3xl hidden sm:block"
        />
      </div>

      <div className="max-w-7xl mx-auto px-4 sm:px-5 md:px-8 lg:px-12 w-full">
        <div className="flex flex-col lg:grid lg:grid-cols-2 gap-6 md:gap-10 lg:gap-16 items-center">
          {/* Text Content */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="text-center lg:text-left w-full"
          >
            <motion.span
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.2 }}
              className="inline-block px-4 py-1.5 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-xs md:text-sm font-semibold mb-4"
            >
              {t('hero.title')}
            </motion.span>

            <h1 className="text-4xl md:text-5xl lg:text-6xl xl:text-7xl font-bold leading-tight mb-4 md:mb-6">
              {t('hero.greeting')} <br />
              <span className="bg-gradient-to-r from-primary to-dark bg-clip-text text-transparent">
                {t('hero.name')}
              </span>
            </h1>

            <p className="text-sm md:text-lg lg:text-xl text-slate-600 dark:text-slate-400 mb-6 md:mb-8 max-w-md mx-auto lg:mx-0 leading-relaxed">
              {t('hero.description')}
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row gap-3 w-full sm:w-auto mx-auto lg:mx-0 mb-6 md:mb-8">
              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                onClick={() => scrollToSection('projects')}
                className="w-full sm:w-auto h-12 md:h-[52px] lg:h-14 px-6 bg-gradient-to-r from-primary to-dark text-white rounded-xl font-semibold flex items-center justify-center gap-2 shadow-lg hover:shadow-xl transition-shadow"
              >
                {t('projects.viewProject')} <FaArrowRight />
              </motion.button>

              <motion.a
                href={`${import.meta.env.BASE_URL}cv/Rifandi_Zaky_Baritwan_CV.pdf`}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto h-12 md:h-[52px] lg:h-14 px-6 border-2 border-primary text-primary dark:text-blue-400 rounded-xl font-semibold flex items-center justify-center gap-2 hover:bg-primary/5 transition-colors"
              >
                {t('hero.button.resume')} <FaDownload />
              </motion.a>
            </div>

            {/* Social Links */}
            <div className="flex items-center justify-center lg:justify-start gap-4">
              <motion.a
                href="https://github.com/rifandizakybaritwancareer"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-primary hover:text-white transition-all"
                aria-label="GitHub"
              >
                <FaGithub className="text-sm md:text-base" />
              </motion.a>
              <motion.a
                href="https://www.linkedin.com/in/rifandi-zaky-baritwan-1425a0398/"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-primary hover:text-white transition-all"
                aria-label="LinkedIn"
              >
                <FaLinkedin className="text-sm md:text-base" />
              </motion.a>
              <motion.a
                href="https://wa.me/6283861729166"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-primary hover:text-white transition-all"
                aria-label="WhatsApp"
              >
                <FaWhatsapp className="text-sm md:text-base" />
              </motion.a>
              <motion.a
                href="mailto:rifandizakybaritwan@gmail.com"
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -2 }}
                className="w-10 h-10 md:w-11 md:h-11 rounded-full bg-gray-100 dark:bg-slate-800 flex items-center justify-center text-slate-700 dark:text-slate-300 hover:bg-primary hover:text-white transition-all"
                aria-label="Email"
              >
                <FaEnvelope className="text-sm md:text-base" />
              </motion.a>
            </div>
          </motion.div>

          {/* Avatar */}
          <motion.div
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.6, delay: 0.3 }}
            className="flex justify-center order-first lg:order-last w-full"
          >
          <div className="relative">
          <div className="absolute -inset-3 bg-gradient-to-r from-primary via-blue-500 to-dark rounded-full blur-2xl opacity-40 animate-pulse"></div>

          <div className="relative w-52 h-52 md:w-72 md:h-72 lg:w-[420px] lg:h-[420px] rounded-full overflow-hidden border-[6px] border-white shadow-2xl">
            <img
              src={profileImage}
              alt="Rifandi Zaky Baritwan"
              className="w-full h-full object-cover hover:scale-105 transition duration-500"
            />
          </div>
        </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
