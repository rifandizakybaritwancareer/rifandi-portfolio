import { motion, AnimatePresence } from 'framer-motion'
import { FaAward } from 'react-icons/fa'
import { useState } from 'react'
import { useTranslation } from 'react-i18next'
import magangHubImg from '../assets/images/magang hub.png'
import electricVehicleImg from '../assets/images/Electric Vehicle.png'
import rtmblSurveyorImg from '../assets/images/RTMBL Surveyor.jpeg'
import labsosImg from '../assets/images/labsos.png'

const Certificates = () => {
  const { t } = useTranslation()

  const certificates = [
    {
      title: t('certificates.items.0.title'),
      issuer: t('certificates.items.0.issuer'),
      year: t('certificates.items.0.year'),
      image: magangHubImg,
      description: t('certificates.items.0.description')
    },
    {
      title: t('certificates.items.1.title'),
      issuer: t('certificates.items.1.issuer'),
      year: t('certificates.items.1.year'),
      image: electricVehicleImg,
      description: t('certificates.items.1.description')
    },
    {
      title: t('certificates.items.2.title'),
      issuer: t('certificates.items.2.issuer'),
      year: t('certificates.items.2.year'),
      image: rtmblSurveyorImg,
      description: t('certificates.items.2.description')
    },
    {
      title: t('certificates.items.3.title'),
      issuer: t('certificates.items.3.issuer'),
      year: t('certificates.items.3.year'),
      image: labsosImg,
      description: t('certificates.items.3.description')
    }
  ]

  const [selectedCertificate, setSelectedCertificate] = useState(null)

  return (
    <section id="certificates" className="py-16 md:py-20 lg:py-28 bg-secondaryBg dark:bg-slate-900">
      <div className="max-w-4xl mx-auto px-5 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">{t('certificates.title')}</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-dark mx-auto rounded-full" />
        </motion.div>

        {certificates.map((cert, idx) => (
          <motion.div
            key={idx}
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: idx * 0.1 }}
            whileHover={{ y: -5 }}
            className="bg-white dark:bg-slate-800 rounded-3xl shadow-xl hover:shadow-2xl transition-all overflow-hidden mb-6 last:mb-0"
          >
            {cert.image ? (
              <motion.div
                onClick={() => setSelectedCertificate(cert)}
                whileHover={{ scale: 1.02 }}
                className="cursor-pointer"
              >
                <img
                  src={cert.image}
                  alt={cert.title}
                  className="w-full h-48 object-cover"
                />
              </motion.div>
            ) : (
              <div className="w-full h-48 bg-gradient-to-br from-primary to-dark flex items-center justify-center">
                <FaAward className="text-white text-4xl" />
              </div>
            )}
            <div className="p-5 md:p-8">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-primary to-dark rounded-2xl flex items-center justify-center flex-shrink-0">
                  <FaAward className="text-white text-lg md:text-xl" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-2">
                    <h3 className="text-lg md:text-xl font-bold">{cert.title}</h3>
                    <span className="text-xs md:text-sm text-primary dark:text-blue-400 font-semibold">{cert.year}</span>
                  </div>
                  <h4 className="text-primary dark:text-blue-400 text-sm md:text-base font-medium mb-2">{cert.issuer}</h4>
                  <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">{cert.description}</p>
                </div>
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      <AnimatePresence>
        {selectedCertificate && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedCertificate(null)}
            className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center p-4"
          >
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              exit={{ scale: 0.8, opacity: 0 }}
              transition={{ type: 'spring', damping: 25, stiffness: 300 }}
              onClick={(e) => e.stopPropagation()}
              className="max-w-4xl max-h-[90vh] overflow-hidden rounded-2xl shadow-2xl"
            >
              <img
                src={selectedCertificate.image}
                alt={selectedCertificate.title}
                className="w-full h-auto max-h-[90vh] object-contain"
              />
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Certificates
