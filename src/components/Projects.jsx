import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { FaGithub, FaExternalLinkAlt, FaTimes } from 'react-icons/fa'
import tpkImg from "../assets/images/tpk.png";
import jamuImg from "../assets/images/jamu.png";
import zakatImg from "../assets/images/zakat.jpeg";
import figmaImg from "../assets/images/Figma.png";

const Projects = () => {
  const [selectedProject, setSelectedProject] = useState(null)

  const projects = [
    {
      id: 1,
      title: 'Website Program Studi Teknologi Pengolahan Kulit',
      year: '2026',
      client: 'Politeknik ATK Yogyakarta',
      image: tpkImg,
      description: 'Developed the official website for the Leather Processing Technology Study Program using Laravel Framework. Implemented dynamic content management for news, announcements, lecturer profiles, curriculum, facilities, downloads, and academic information. Designed a responsive and modern user interface with Tailwind CSS. Optimized the administrator dashboard for easier content management.',
      technologies: ['Laravel', 'Tailwind CSS', 'MySQL', 'JavaScript', 'Vite'],
      features: ['Responsive Design', 'Admin Dashboard', 'News Management', 'Academic Information', 'Lecturer Profiles', 'Gallery', 'Facilities', 'Downloads'],
      challenges: 'Creating a scalable CMS that non-technical staff can easily manage.',
      solutions: 'Implemented Laravel for admin dashboard with custom content management features.',
      responsibilities: 'Developed responsive web interfaces. Built dynamic CMS. Integrated academic content. Optimized administrator workflow.',
      github: 'https://github.com/rifandizakybaritwancareer/TPK_ATK_Yogyakarta'',
      demo: 'https://tpk.politeknikatk.ac.id/'
    },
    {
      id: 2,
      title: 'Website Desa Wisata Jamu Kiringan',
      year: '2025',
      image: jamuImg,
      description: 'Developed a tourism village profile website using Laravel. Implemented gallery pages, UMKM information, tourism information, and content management features. Focused on responsive UI and accessibility.',
      technologies: ['Laravel', 'Bootstrap', 'MySQL', 'JavaScript'],
      features: ['Tourism Information', 'UMKM Profiles', 'Gallery', 'Content Management', 'Responsive Design'],
      challenges: 'Building a responsive booking system that works on mobile devices.',
      solutions: 'Used Bootstrap for responsive design and implemented custom booking logic with validation.',
      responsibilities: 'Developed tourism website. Implemented responsive UI. Built information management modules.',
      github: '#',
      demo: '#'
    },
    {
      id: 3,
      title: 'Sistem Informasi Zakat',
      year: 'Final Project',
      image: zakatImg,
      description: 'Developed a web-based Zakat Information System for Pondok Pesantren Terpadu Al-Mumtaz. Built modules for Muzakki, Mustahik, Zakat Categories, Payment Confirmation, Distribution Management, and Reports.',
      technologies: ['CodeIgniter 3', 'Bootstrap', 'MySQL', 'JavaScript'],
      features: ['Muzakki Management', 'Mustahik Management', 'Zakat Categories', 'Payment Confirmation', 'Distribution Management', 'Reports'],
      challenges: 'Ensuring accurate zakat calculations according to Islamic principles.',
      solutions: 'Implemented comprehensive calculation logic with detailed documentation.',
      responsibilities: 'Full-stack development and system maintenance.',
      github: '#',
      demo: '#'
    },
    {
      id: 4,
      title: 'StockSync UI/UX Design',
      year: '2023',
      image: figmaImg,
      description: 'Designed an inventory management application interface using Figma. Created dashboard layouts, stock management pages, and user flows. Focused on responsive, intuitive, and user-friendly experiences.',
      technologies: ['Figma'],
      features: ['Dashboard', 'Stock Management', 'User Flows', 'Responsive UI'],
      challenges: 'Creating an intuitive interface for complex inventory workflows.',
      solutions: 'Conducted user research and created iterative prototypes.',
      responsibilities: 'Full UI/UX design from wireframes to high-fidelity mockups.',
      github: '#',
      demo: '#'
    },
    {
      id: 5,
      title: 'Trilogi Coffee Branding Design',
      year: '2023',
      image: figmaImg,
      description: 'Created branding concepts, logo placement, packaging mockups, promotional visuals, and modern coffee branding assets.',
      technologies: ['Figma'],
      features: ['Logo Design', 'Packaging', 'Business Cards', 'Social Media Assets'],
      challenges: 'Creating a brand identity that stands out in the competitive coffee market.',
      solutions: 'Developed a unique visual system with warm color palette and modern typography.',
      responsibilities: 'Full branding design and visual identity development.',
      github: '#',
      demo: '#'
    }
  ]

  return (
    <section id="projects" className="py-16 md:py-20 lg:py-28 bg-secondaryBg dark:bg-slate-900">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl font-bold mb-4">Projects</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-dark mx-auto rounded-full" />
        </motion.div>

        {/* Mobile: Horizontal Scroll */}
        <div className="md:hidden overflow-x-auto pb-4 -mx-5 px-5">
          <div className="flex gap-4" style={{ minWidth: 'max-content' }}>
            {projects.map((project, idx) => (
              <motion.div
                key={project.id}
                initial={{ opacity: 0, x: 20 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.6, delay: idx * 0.05 }}
                className="w-72 flex-shrink-0 bg-white dark:bg-slate-800 rounded-2xl overflow-hidden shadow-xl cursor-pointer"
                onClick={() => setSelectedProject(project)}
              >
              <div className="h-40 md:h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg md:text-xl font-bold">{project.title}</h3>
                  <span className="text-xs md:text-sm text-primary dark:text-blue-400 font-semibold">{project.year}</span>
                </div>
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-3 md:mb-4 line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
                  {project.technologies.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-2 py-0.5 md:px-3 md:py-1 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-[10px] md:text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 md:gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-blue-400 transition-colors"
                  >
                    <FaGithub className="text-sm" /> GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-blue-400 transition-colors"
                  >
                    <FaExternalLinkAlt className="text-sm" /> Demo
                  </a>
                </div>
              </div>
              </motion.div>
            ))}
          </div>
        </div>

        {/* Tablet & Desktop: Grid */}
        <div className="hidden md:grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, idx) => (
            <motion.div
              key={project.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.6, delay: idx * 0.05 }}
              whileHover={{ y: -5 }}
              className="bg-white dark:bg-slate-800 rounded-2xl md:rounded-3xl overflow-hidden shadow-xl hover:shadow-2xl transition-all cursor-pointer"
              onClick={() => setSelectedProject(project)}
            >
              <div className="h-40 md:h-48 overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover transition-transform duration-300 hover:scale-110"
                />
              </div>
              <div className="p-4 md:p-6">
                <div className="flex items-center justify-between mb-2">
                  <h3 className="text-lg md:text-xl font-bold">{project.title}</h3>
                  <span className="text-xs md:text-sm text-primary dark:text-blue-400 font-semibold">{project.year}</span>
                </div>
                <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400 mb-3 md:mb-4 line-clamp-3">{project.description}</p>
                <div className="flex flex-wrap gap-1.5 md:gap-2 mb-3 md:mb-4">
                  {project.technologies.map((tech, techIdx) => (
                    <span
                      key={techIdx}
                      className="px-2 py-0.5 md:px-3 md:py-1 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-[10px] md:text-xs font-medium"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-3 md:gap-4">
                  <a
                    href={project.github}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-blue-400 transition-colors"
                  >
                    <FaGithub className="text-sm" /> GitHub
                  </a>
                  <a
                    href={project.demo}
                    target="_blank"
                    rel="noopener noreferrer"
                    onClick={(e) => e.stopPropagation()}
                    className="flex items-center gap-1.5 md:gap-2 text-xs md:text-sm text-slate-600 dark:text-slate-400 hover:text-primary dark:hover:text-blue-400 transition-colors"
                  >
                    <FaExternalLinkAlt className="text-sm" /> Demo
                  </a>
                </div>
              </div>
            </motion.div>
          ))}
        </div>

        <AnimatePresence>
          {selectedProject && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-4 bg-black/80"
              onClick={() => setSelectedProject(null)}
            >
              <motion.div
                initial={{ scale: 0.95, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                exit={{ scale: 0.95, y: 20 }}
                onClick={(e) => e.stopPropagation()}
                className="bg-white dark:bg-slate-800 rounded-2xl sm:rounded-3xl max-w-4xl w-full max-h-[90vh] overflow-y-auto"
              >
                <div className="relative">
                  <div className="h-48 sm:h-64 overflow-hidden">
                    <img 
                      src={selectedProject.image} 
                      alt={selectedProject.title} 
                      className="w-full h-full object-cover"
                    />
                  </div>
                  <button
                    onClick={() => setSelectedProject(null)}
                    className="absolute top-3 right-3 p-2 bg-white dark:bg-slate-900 rounded-full shadow-lg hover:scale-110 transition-transform"
                    aria-label="Close"
                  >
                    <FaTimes />
                  </button>
                </div>
                <div className="p-5 md:p-8">
                  <div className="flex items-center justify-between mb-3 md:mb-4">
                    <h2 className="text-xl md:text-2xl lg:text-3xl font-bold">{selectedProject.title}</h2>
                    <span className="text-sm md:text-lg text-primary dark:text-blue-400 font-semibold">{selectedProject.year}</span>
                  </div>
                  <p className="text-sm md:text-base text-slate-600 dark:text-slate-400 mb-5 md:mb-6 leading-relaxed">{selectedProject.description}</p>
                  
                  <div className="mb-5 md:mb-6">
                    <h3 className="text-sm md:text-lg font-semibold mb-2 md:mb-3 text-primary dark:text-blue-400">Technologies</h3>
                    <div className="flex flex-wrap gap-1.5 md:gap-2">
                      {selectedProject.technologies.map((tech, idx) => (
                        <span
                          key={idx}
                          className="px-2.5 py-0.5 md:px-3 md:py-1 bg-primary/10 text-primary dark:bg-blue-900/30 dark:text-blue-400 rounded-full text-xs md:text-sm font-medium"
                        >
                          {tech}
                        </span>
                      ))}
                    </div>
                  </div>

                  <div className="mb-5 md:mb-6">
                    <h3 className="text-sm md:text-lg font-semibold mb-2 md:mb-3 text-primary dark:text-blue-400">Features</h3>
                    <ul className="list-disc list-inside text-xs md:text-sm text-slate-600 dark:text-slate-400 space-y-1.5 md:space-y-2">
                      {selectedProject.features.map((feature, idx) => (
                        <li key={idx}>{feature}</li>
                      ))}
                    </ul>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-5 md:gap-6 mb-5 md:mb-6">
                    <div>
                      <h3 className="text-sm md:text-lg font-semibold mb-2 md:mb-3 text-primary dark:text-blue-400">Challenges</h3>
                      <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">{selectedProject.challenges}</p>
                    </div>
                    <div>
                      <h3 className="text-sm md:text-lg font-semibold mb-2 md:mb-3 text-primary dark:text-blue-400">Solutions</h3>
                      <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">{selectedProject.solutions}</p>
                    </div>
                  </div>

                  <div className="mb-5 md:mb-6">
                    <h3 className="text-sm md:text-lg font-semibold mb-2 md:mb-3 text-primary dark:text-blue-400">Responsibilities</h3>
                    <p className="text-xs md:text-sm text-slate-600 dark:text-slate-400">{selectedProject.responsibilities}</p>
                  </div>

                  <div className="flex flex-col sm:flex-row gap-3">
                    <a
                      href={selectedProject.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-5 py-2.5 md:px-6 md:py-3 bg-slate-100 dark:bg-slate-700 rounded-xl md:rounded-full font-semibold hover:bg-slate-200 dark:hover:bg-slate-600 transition-colors text-xs md:text-sm"
                    >
                      <FaGithub /> View on GitHub
                    </a>
                    <a
                      href={selectedProject.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex items-center justify-center gap-2 px-5 py-2.5 md:px-6 md:py-3 bg-gradient-to-r from-primary to-dark text-white rounded-xl md:rounded-full font-semibold hover:shadow-xl transition-shadow text-xs md:text-sm"
                    >
                      <FaExternalLinkAlt /> Live Demo
                    </a>
                  </div>
                </div>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </section>
  )
}

export default Projects
