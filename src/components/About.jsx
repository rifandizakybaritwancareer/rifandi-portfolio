import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const About = () => {
  const { t } = useTranslation()

  const highlights = [
    { label: t('about.highlights.degree'), value: t('about.highlights.degreeValue') },
    { label: t('about.highlights.gpa'), value: t('about.highlights.gpaValue') },
    { label: t('about.highlights.university'), value: t('about.highlights.universityValue') },
    { label: t('about.highlights.focus'), value: t('about.highlights.focusValue') }
  ]

  return (
    <section id="about" className="py-16 md:py-20 lg:py-28 bg-secondaryBg dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('about.title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-dark mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 md:gap-10 lg:gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <div className="relative">
              <div className="absolute -inset-3 md:-inset-4 bg-gradient-to-r from-primary to-dark rounded-3xl blur-xl opacity-20" />
              <div className="relative bg-white dark:bg-slate-800 p-5 md:p-7 rounded-3xl shadow-xl">
                <h3 className="text-xl md:text-2xl font-semibold mb-4 md:mb-6 text-primary dark:text-blue-400">{t('about.summary')}</h3>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mb-4 md:mb-6 leading-relaxed">
                  {t('about.description1')}
                </p>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mb-4 md:mb-6 leading-relaxed">
                  {t('about.description2')}
                </p>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mb-4 md:mb-6 leading-relaxed">
                  {t('about.description3')}
                </p>
                <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 leading-relaxed">
                  {t('about.description4')}
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <div className="space-y-3 md:space-y-4">
              {highlights.map((item, idx) => (
                <motion.div
                  key={idx}
                  initial={{ opacity: 0, y: 10 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  className="bg-white dark:bg-slate-800 p-4 md:p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1"
                >
                  <h4 className="text-sm md:text-lg font-semibold mb-1 md:mb-2">{item.label}</h4>
                  <p className="text-primary dark:text-blue-400 font-medium text-sm md:text-base">{item.value}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default About
