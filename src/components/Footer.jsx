import { motion } from 'framer-motion'
import { FaGithub, FaLinkedin, FaWhatsapp, FaEnvelope } from 'react-icons/fa'
import { useTranslation } from 'react-i18next'

const Footer = () => {
  const { t } = useTranslation()
  
  const socialLinks = [
    { icon: FaGithub, link: '#' },
    { icon: FaLinkedin, link: 'https://www.linkedin.com/in/rifandi-zaky-baritwan-1425a0398/' },
    { icon: FaWhatsapp, link: 'https://wa.me/6283861729166' },
    { icon: FaEnvelope, link: 'mailto:rifandizakybaritwan@gmail.com' }
  ]

  return (
    <footer className="py-10 md:py-12 bg-slate-950 text-white">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        <div className="flex flex-col md:flex-row items-center justify-between gap-6">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center md:text-left"
          >
            <h3 className="text-xl md:text-2xl font-bold bg-gradient-to-r from-blue-400 to-blue-600 bg-clip-text text-transparent mb-1 md:mb-2">
              Rifandi Zaky Baritwan
            </h3>
            <p className="text-slate-400 text-xs md:text-sm">{t('hero.title')}</p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: 0.1 }}
            className="flex gap-3 md:gap-4"
          >
            {socialLinks.map((social, idx) => (
              <motion.a
                key={idx}
                whileHover={{ scale: 1.2, y: -3 }}
                href={social.link}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 md:w-10 md:h-10 bg-slate-800 rounded-full flex items-center justify-center hover:bg-primary transition-colors"
              >
                <social.icon className="text-sm md:text-base" />
              </motion.a>
            ))}
          </motion.div>
        </div>

        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.2 }}
          className="mt-6 md:mt-8 pt-5 md:pt-8 border-t border-slate-800 text-center text-slate-400"
        >
          <p className="text-[10px] md:text-xs">{t('footer.copyright')}</p>
        </motion.div>
      </div>
    </footer>
  )
}

export default Footer
