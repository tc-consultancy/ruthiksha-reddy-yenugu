import { motion } from 'framer-motion'

export default function About() {
  return (
    <section id="about" className="min-h-screen bg-white py-12 md:py-24 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-16 text-center"
        >
          <span className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">Get to Know Me</span>
          <h2 className="text-4xl md:text-6xl font-bold text-black mt-4">
            About <span className="text-gray-400">Ruthiksha</span>
          </h2>
        </motion.div>

        {/* Main Content Grid */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 mb-12">
          {/* Bio Section - Takes more space */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="lg:col-span-8 bg-gradient-to-br from-gray-50 to-gray-100 rounded-3xl p-8 md:p-10"
          >
            <div className="flex items-start gap-4 mb-6">
              <div className="w-16 h-16 rounded-2xl bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center text-3xl flex-shrink-0">
                👋
              </div>
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-black mb-2">Hello, I'm Ruthiksha!</h3>
                <p className="text-sm text-gray-500">She/Her • Data Analyst • Available for Opportunities</p>
              </div>
            </div>

            <div className="space-y-4 text-gray-700 leading-relaxed">
              <p className="text-base md:text-lg">
                I'm a Data Analyst with <span className="font-semibold text-black">4+ years of experience</span> turning 
                data into actionable insights across banking, healthcare, and insurance sectors.
              </p>
              
              <p className="text-sm md:text-base">
                I specialize in SQL, Python, Power BI, and Tableau, with hands-on experience in cloud platforms 
                like AWS, Azure, and GCP. With a background in Cybersecurity, I bring a strong focus on secure 
                and reliable data handling.
              </p>

              <p className="text-sm md:text-base">
                My work has contributed to reducing fraud, improving healthcare outcomes, and automating 
                reporting processes. I enjoy solving complex problems, building data pipelines, and creating 
                impactful dashboards.
              </p>
            </div>

            {/* Quick Stats */}
            <div className="grid grid-cols-3 gap-4 mt-8 pt-8 border-t border-gray-300">
              <div>
                <div className="text-2xl md:text-3xl font-bold text-black">4+</div>
                <div className="text-xs text-gray-600">Years Experience</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-black">3</div>
                <div className="text-xs text-gray-600">Industries</div>
              </div>
              <div>
                <div className="text-2xl md:text-3xl font-bold text-black">50+</div>
                <div className="text-xs text-gray-600">Skills</div>
              </div>
            </div>
          </motion.div>

          {/* Side Cards */}
          <div className="lg:col-span-4 space-y-6">
            {/* Expertise Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="bg-black text-white rounded-3xl p-6 md:p-8"
            >
              <h3 className="text-xl md:text-2xl font-bold mb-6">Core Expertise</h3>
              <div className="space-y-3">
                {["SQL & Python", "Power BI & Tableau", "Cloud Platforms", "Data Pipelines", "Cybersecurity", "Machine Learning"].map((skill, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ duration: 0.3, delay: index * 0.05 }}
                    className="flex items-center gap-3"
                  >
                    <div className="w-1.5 h-1.5 bg-white rounded-full"></div>
                    <span className="text-sm md:text-base">{skill}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            {/* Profile Image Card */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative rounded-3xl md:px-12 overflow-hidden"
            >
              <div className="absolute inset-0 bg-gradient-to-br "></div>
              <img 
                src={'/image.png'}
                alt="Professional portrait" 
                className="w-full h-[280px] rounded-3xl object-top object-fill"
              />
            </motion.div>
          </div>
        </div>

        {/* Education Timeline */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mt-16"
        >
          <h3 className="text-3xl md:text-4xl font-bold text-black mb-8 text-center">
            Academic <span className="text-gray-400">Journey</span>
          </h3>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {/* Masters */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5 }}
              className="relative bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-6 border-2 border-blue-200"
            >
              <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center text-xl">
                🎓
              </div>
              <div className="text-xs font-semibold text-blue-600 mb-3">2023 - 2025</div>
              <h4 className="text-xl md:text-2xl font-bold text-black mb-2">Masters</h4>
              <p className="text-base font-semibold text-gray-700 mb-1">Cybersecurity</p>
              <p className="text-sm text-gray-600 mb-4">University of North Texas</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-1 bg-white text-gray-700 rounded-full text-xs">MLflow</span>
                <span className="px-2 py-1 bg-white text-gray-700 rounded-full text-xs">Feature Tools</span>
              </div>
            </motion.div>

            {/* Bachelors */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.1 }}
              className="relative bg-gradient-to-br from-green-50 to-teal-50 rounded-3xl p-6 border-2 border-green-200"
            >
              <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl flex items-center justify-center text-xl">
                📚
              </div>
              <div className="text-xs font-semibold text-green-600 mb-3">2018 - 2022</div>
              <h4 className="text-xl md:text-2xl font-bold text-black mb-2">Bachelor's</h4>
              <p className="text-base font-semibold text-gray-700 mb-1">Information Technology</p>
              <p className="text-sm text-gray-600 mb-4">JB Institute of Engineering</p>
              <div className="flex flex-wrap gap-1.5">
                <span className="px-2 py-1 bg-white text-gray-700 rounded-full text-xs">MySQL</span>
                <span className="px-2 py-1 bg-white text-gray-700 rounded-full text-xs">SQL</span>
              </div>
            </motion.div>

            {/* Certification */}
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.5, delay: 0.2 }}
              className="relative bg-gradient-to-br from-orange-50 to-yellow-50 rounded-3xl p-6 border-2 border-orange-200"
            >
              <div className="absolute -top-3 -right-3 w-12 h-12 bg-gradient-to-br from-orange-400 to-yellow-500 rounded-2xl flex items-center justify-center text-xl">
                ☁️
              </div>
              <div className="text-xs font-semibold text-orange-600 mb-3">Jun 2023 - Jun 2026</div>
              <h4 className="text-xl md:text-2xl font-bold text-black mb-2">AWS Certified</h4>
              <p className="text-base font-semibold text-gray-700 mb-1">Cloud Practitioner</p>
              <p className="text-sm text-gray-600 mb-4">Amazon Web Services</p>
              <div className="text-xs text-gray-500 font-mono">
                ID: EQH41WXC8BF41QS9
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}
