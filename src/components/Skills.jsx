import { motion } from 'framer-motion'
import { FaCode, FaServer, FaTools, FaPalette, FaUsers } from 'react-icons/fa'

const SkillBadge = ({ name }) => {
  return (
    <motion.span
      whileHover={{ scale: 1.05 }}
      transition={{ duration: 0.3 }}
      className="inline-flex items-center px-4 py-2 rounded-full text-sm font-medium bg-slate-700/50 border border-slate-600 text-white hover:bg-primary hover:border-primary hover:shadow-lg transition-all cursor-default"
    >
      {name}
    </motion.span>
  )
}

const SkillCard = ({ icon: Icon, title, skills, delay }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      whileHover={{ y: -6 }}
      className="bg-slate-800/70 backdrop-blur-sm border border-slate-700/50 p-6 rounded-3xl shadow-xl hover:shadow-2xl transition-all"
    >
      <div className="mb-4">
        <div className="w-12 h-12 rounded-2xl bg-gradient-to-r from-primary to-dark flex items-center justify-center mb-3">
          <Icon className="text-white text-lg" />
        </div>
        <h3 className="text-xl font-bold text-white">{title}</h3>
      </div>
      <div className="flex flex-wrap gap-2">
        {skills.map((skill, idx) => (
          <SkillBadge key={idx} name={skill} />
        ))}
      </div>
    </motion.div>
  )
}

const Skills = () => {
  const skillCategories = [
    {
      icon: FaCode,
      title: 'Frontend',
      skills: ['React', 'JavaScript', 'HTML5', 'CSS3', 'Tailwind CSS', 'Bootstrap', 'Responsive Design', 'REST API']
    },
    {
      icon: FaServer,
      title: 'Backend',
      skills: ['Laravel', 'PHP', 'MySQL', 'MVC', 'Authentication']
    },
    {
      icon: FaPalette,
      title: 'UI/UX',
      skills: ['Figma', 'Wireframe', 'Prototype', 'User Flow']
    },
    {
      icon: FaTools,
      title: 'Tools',
      skills: ['Git', 'GitHub', 'VS Code', 'Postman', 'Composer', 'Vite', 'XAMPP']
    },
    {
      icon: FaUsers,
      title: 'Soft Skills',
      skills: ['Problem Solving', 'Teamwork', 'Communication', 'Adaptability']
    }
  ]

  return (
    <section id="skills" className="py-16 md:py-20 lg:py-28 bg-[#0F172A]">
      <div className="max-w-7xl mx-auto px-5 md:px-8 lg:px-12">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
          className="text-center mb-10 md:mb-16"
        >
          <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold mb-4 text-white">Skills</h2>
          <div className="w-24 h-1 bg-gradient-to-r from-primary to-dark mx-auto rounded-full" />
        </motion.div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
          {skillCategories.map((category, idx) => (
            <SkillCard
              key={idx}
              icon={category.icon}
              title={category.title}
              skills={category.skills}
              delay={idx * 0.1}
            />
          ))}
        </div>
      </div>
    </section>
  )
}

export default Skills
