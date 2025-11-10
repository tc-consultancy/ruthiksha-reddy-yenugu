import { motion } from 'framer-motion'

export default function Education() {
  return (
    <section id="education" className="min-h-screen bg-white py-12 md:py-24 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-20 text-center"
        >
          <span className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">Academic Background</span>
          <h2 className="text-4xl md:text-6xl font-bold text-black mt-4">
            Education & <span className="text-gray-400">Certifications</span>
          </h2>
        </motion.div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 md:gap-12 mb-12 md:mb-20">
          {/* Masters */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="relative bg-white border-2 border-gray-200 rounded-3xl p-6 md:p-10"
          >
            <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-blue-400 to-purple-500 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-xl md:text-2xl">🎓</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-black mb-3">Masters in Cybersecurity</h3>
            <p className="text-lg md:text-xl text-gray-700 mb-4">University of North Texas</p>
            <p className="text-gray-500 mb-6">Aug 2023 - May 2025</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">Feature Tools</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">MLflow</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">+46 skills</span>
            </div>
          </motion.div>

          {/* Bachelors */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
            className="relative bg-white border-2 border-gray-200 rounded-3xl p-6 md:p-10"
          >
            <div className="w-12 h-12 md:w-16 md:h-16 bg-gradient-to-br from-green-400 to-teal-500 rounded-2xl flex items-center justify-center mb-6">
              <span className="text-xl md:text-2xl">📚</span>
            </div>
            <h3 className="text-2xl md:text-3xl font-bold text-black mb-3">Bachelor's in Information Technology</h3>
            <p className="text-lg md:text-xl text-gray-700 mb-4">JB Institute of Engineering and Technology</p>
            <p className="text-gray-500 mb-6">Jul 2018 - Jun 2022</p>
            <div className="flex flex-wrap gap-2">
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">MySQL</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">SQL</span>
              <span className="px-3 py-1 bg-gray-100 text-gray-700 rounded-full text-xs">+32 skills</span>
            </div>
          </motion.div>
        </div>

        {/* Certifications */}
        <div className="mt-12 md:mt-20">
          <h3 className="text-3xl md:text-4xl font-bold text-black mb-8 md:mb-12 text-center">Certifications</h3>
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
            className="max-w-4xl mx-auto"
          >
            <div className="bg-gradient-to-r from-orange-400 to-yellow-500 rounded-3xl p-6 md:p-12 text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white opacity-10 rounded-full -mr-32 -mt-32"></div>
              <div className="absolute bottom-0 left-0 w-48 h-48 bg-white opacity-10 rounded-full -ml-24 -mb-24"></div>
              
              <div className="relative z-10">
                <div className="flex flex-col md:flex-row items-start justify-between mb-6 gap-4">
                  <div>
                    <h4 className="text-2xl md:text-3xl font-bold mb-2">AWS Certified Cloud Practitioner</h4>
                    <p className="text-base md:text-lg opacity-90">Amazon Web Services (AWS)</p>
                  </div>
                  <div className="text-4xl md:text-5xl">☁️</div>
                </div>
                <div className="flex flex-col sm:flex-row items-start sm:items-center gap-4 sm:gap-8 text-sm opacity-90">
                  <div>
                    <span className="block font-semibold">Issued</span>
                    <span>Jun 2023</span>
                  </div>
                  <div>
                    <span className="block font-semibold">Expires</span>
                    <span>Jun 2026</span>
                  </div>
                  <div>
                    <span className="block font-semibold">Credential ID</span>
                    <span className="break-all">EQH41WXC8BF41QS9</span>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  )
}
