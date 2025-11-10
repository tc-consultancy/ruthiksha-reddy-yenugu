import { motion } from 'framer-motion'

export default function Skills() {
  const skillCategories = [
    {
      title: "Programming & Databases",
      icon: "💻",
      skills: ["SQL", "Python", "MySQL", "PostgreSQL", "MongoDB"],
      color: "from-blue-500 to-cyan-500"
    },
    {
      title: "Data Visualization",
      icon: "📊",
      skills: ["Power BI", "Tableau", "Excel", "Data Studio"],
      color: "from-purple-500 to-pink-500"
    },
    {
      title: "Cloud Platforms",
      icon: "☁️",
      skills: ["AWS", "Azure", "GCP", "Cloud Computing"],
      color: "from-orange-500 to-red-500"
    },
    {
      title: "Analytics & ML",
      icon: "🤖",
      skills: ["Predictive Analytics", "Machine Learning", "MLflow", "Feature Tools"],
      color: "from-green-500 to-teal-500"
    },
    {
      title: "Security",
      icon: "🔒",
      skills: ["Cybersecurity", "Data Security", "Compliance"],
      color: "from-indigo-500 to-purple-500"
    },
    {
      title: "Other Tools",
      icon: "🛠️",
      skills: ["Git", "Docker", "ETL", "Data Pipelines"],
      color: "from-yellow-500 to-orange-500"
    }
  ]

  return (
    <section id="skills" className="min-h-screen bg-[#f5f5f5] py-12 md:py-24 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-20 text-center"
        >
          <span className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">Technical Expertise</span>
          <h2 className="text-4xl md:text-6xl font-bold text-black mt-4">
            Skills & <span className="text-gray-400">Technologies</span>
          </h2>
        </motion.div>

        {/* Skills Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
          {skillCategories.map((category, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: index * 0.1 }}
              className="bg-white rounded-3xl p-6 md:p-8"
            >
              <div className={`w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br ${category.color} rounded-2xl flex items-center justify-center mb-6 text-2xl md:text-3xl`}>
                {category.icon}
              </div>
              <h3 className="text-xl md:text-2xl font-bold text-black mb-6">{category.title}</h3>
              <div className="space-y-3">
                {category.skills.map((skill, idx) => (
                  <div key={idx} className="flex items-center gap-3">
                    <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${category.color}`}></div>
                    <span className="text-gray-700 text-sm md:text-base">{skill}</span>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* Additional Info */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-12 md:mt-20 text-center"
        >
          <div className="inline-block bg-white rounded-full px-6 md:px-8 py-3 md:py-4">
            <p className="text-sm md:text-base text-gray-600">
              <span className="font-bold text-black">50+</span> Technical Skills Across Multiple Domains
            </p>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
