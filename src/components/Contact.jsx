import { useState } from 'react'
import { motion } from 'framer-motion'
import { FaEnvelope, FaLinkedin, FaGithub, FaWhatsapp, FaMapMarkerAlt } from 'react-icons/fa'

const Contact = () => {
  const [formData, setFormData] = useState({ name: '', email: '', message: '' })

  const handleSubmit = (e) => {
    e.preventDefault()
    alert('Thank you for your message! I will get back to you soon.')
    setFormData({ name: '', email: '', message: '' })
  }

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value })
  }

  const contactInfo = [
    { icon: FaEnvelope, label: 'Email', value: 'rifandizakybaritwan@gmail.com', link: 'mailto:rifandizakybaritwan@gmail.com' },
    { icon: FaLinkedin, label: 'LinkedIn', value: 'linkedin.com/in/rifandi-zaky-baritwan-1425a0398', link: 'https://www.linkedin.com/in/rifandi-zaky-baritwan-1425a0398/' },
    { icon: FaGithub, label: 'GitHub', value: 'github.com/rifandizakybaritwancareer', link: 'https://github.com/rifandizakybaritwancareer' },
    { icon: FaWhatsapp, label: 'WhatsApp', value: '+62 838-6172-9166', link: 'https://wa.me/6283861729166' },
    { icon: FaMapMarkerAlt, label: 'Location', value: 'Yogyakarta, Indonesia', link: null }
  ]

  return (
    <section id="contact" className="py-16 md:py-20 lg:py-28">
      <div className="max-w-6xl mx-auto px-5 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Get In Touch</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-dark mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h3 className="text-xl md:text-2xl font-bold mb-4 md:mb-6">Let's Work Together</h3>
            <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-6 md:mb-8 leading-relaxed">
              I'm always open to discussing new projects, creative ideas, or opportunities to be part of your visions.
              Feel free to reach out through any of the channels below!
            </p>

            <div className="space-y-3 md:space-y-4">
              {contactInfo.map((info, idx) => (
                <motion.a
                  key={idx}
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ duration: 0.4, delay: idx * 0.05 }}
                  href={info.link}
                  target={info.link ? '_blank' : '_self'}
                  rel="noopener noreferrer"
                  className={`flex items-center gap-3 md:gap-4 p-3 md:p-4 bg-white dark:bg-slate-800 rounded-2xl shadow-xl ${info.link ? 'hover:shadow-2xl hover:-translate-y-1 transition-all cursor-pointer' : ''}`}
                >
                  <div className="w-10 h-10 md:w-12 md:h-12 bg-gradient-to-br from-primary to-dark rounded-full flex items-center justify-center text-white flex-shrink-0">
                    <info.icon className="text-sm md:text-base" />
                  </div>
                  <div>
                    <div className="text-[10px] md:text-xs text-slate-500 dark:text-slate-400">{info.label}</div>
                    <div className="font-semibold text-xs md:text-sm">{info.value}</div>
                  </div>
                </motion.a>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.1 }}
          >
            <form onSubmit={handleSubmit} className="bg-white dark:bg-slate-800 p-5 md:p-8 rounded-3xl shadow-xl">
              <div className="mb-4 md:mb-6">
                <label htmlFor="name" className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">Name</label>
                <input
                  type="text"
                  id="name"
                  name="name"
                  value={formData.name}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 md:px-5 md:py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-xs md:text-sm"
                  placeholder="Your name"
                />
              </div>

              <div className="mb-4 md:mb-6">
                <label htmlFor="email" className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">Email</label>
                <input
                  type="email"
                  id="email"
                  name="email"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  className="w-full px-4 py-3 md:px-5 md:py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary transition-all text-xs md:text-sm"
                  placeholder="your@email.com"
                />
              </div>

              <div className="mb-5 md:mb-6">
                <label htmlFor="message" className="block text-xs md:text-sm font-medium mb-1.5 md:mb-2">Message</label>
                <textarea
                  id="message"
                  name="message"
                  value={formData.message}
                  onChange={handleChange}
                  required
                  rows="5"
                  className="w-full px-4 py-3 md:px-5 md:py-3.5 rounded-xl border border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-900 focus:outline-none focus:ring-2 focus:ring-primary transition-all resize-none text-xs md:text-sm"
                  placeholder="Your message..."
                />
              </div>

              <motion.button
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                type="submit"
                className="w-full py-3 md:py-4 bg-gradient-to-r from-primary to-dark text-white rounded-xl font-semibold shadow-lg hover:shadow-xl transition-shadow text-xs md:text-sm"
              >
                Send Message
              </motion.button>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Contact
