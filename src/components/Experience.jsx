import { motion } from 'framer-motion'
import { useTranslation } from 'react-i18next'

const Experience = () => {
  const { t } = useTranslation()
  
  const experiences = t('experience.items', { returnObjects: true })

  return (
    <section id="experience" className="py-16 md:py-20 lg:py-28">
      <div className="max-w-4xl mx-auto px-5 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('experience.title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-dark mx-auto rounded-full" />
        </motion.div>

        <div className="relative">
          <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-0.5 bg-gradient-to-b from-primary to-dark" />
          
          {experiences.map((exp, idx) => (
            <motion.div
              key={idx}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              className={`relative mb-10 md:mb-12 flex ${idx % 2 === 0 ? 'md:flex-row' : 'md:flex-row-reverse'}`}
            >
              <div className={`flex-1 ${idx % 2 === 0 ? 'md:pr-8 md:text-right' : 'md:pl-8'}`}
              >
                <div className="bg-white dark:bg-slate-800 p-4 md:p-6 rounded-2xl shadow-xl hover:shadow-2xl transition-all hover:-translate-y-1 ml-12 md:ml-0">
                  <span className="inline-block px-3 py-1 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-xs md:text-sm font-semibold mb-2 md:mb-3">
                    {exp.period}
                  </span>
                  <h3 className="text-lg md:text-xl font-bold mb-1 md:mb-2">{exp.title}</h3>
                  <h4 className="text-primary dark:text-blue-400 text-sm md:text-base font-medium mb-2 md:mb-3">{exp.company}</h4>
                  <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-2 md:mb-3">{exp.description}</p>
                  <ul className={`list-disc ${idx % 2 === 0 ? 'md:list-inside md:text-right' : 'list-inside'} text-xs md:text-sm text-slate-600 dark:text-slate-400 space-y-1 md:space-y-2`}>
                    {exp.responsibilities.map((resp, respIdx) => (
                      <li key={respIdx}>{resp}</li>
                    ))}
                  </ul>
                </div>
              </div>
              <div className="absolute left-4 md:left-1/2 w-6 h-6 md:w-8 md:h-8 bg-primary rounded-full border-4 border-white dark:border-slate-950 transform md:-translate-x-1/2 z-10" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  )
}

export default Experience
