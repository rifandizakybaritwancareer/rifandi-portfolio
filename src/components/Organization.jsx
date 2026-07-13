import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const Organization = () => {
  const { t } = useTranslation()
  
  const organizations = t('organization.items', { returnObjects: true })

  return (
    <section id="organization" className="py-16 md:py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-5 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('organization.title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-dark mx-auto rounded-full" />
        </motion.div>

        {organizations.map((org, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-slate-800 p-5 md:p-8 rounded-3xl shadow-xl hover:shadow-2xl transition-all"
          >
            <span className="inline-block px-3 py-1 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-xs md:text-sm font-semibold mb-2 md:mb-3">
              {org.period}
            </span>
            <h3 className="text-xl md:text-2xl font-bold mb-1 md:mb-2">{org.title}</h3>
            <h4 className="text-primary dark:text-blue-400 text-base md:text-xl font-medium mb-2 md:mb-3">{org.organization}</h4>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-3 md:mb-4">{org.description}</p>
            <ul className="list-disc list-inside text-xs md:text-sm text-slate-600 dark:text-slate-400 space-y-1.5 md:space-y-2">
              {org.responsibilities.map((resp, respIdx) => (
                <li key={respIdx}>{resp}</li>
              ))}
            </ul>
          </motion.div>
        ))}
      </div>
    </section>
  )
}

export default Organization
