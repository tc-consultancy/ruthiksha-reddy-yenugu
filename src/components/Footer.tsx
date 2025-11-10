import { motion } from 'framer-motion'

export default function Footer() {
  return (
    <footer className="bg-black text-white py-12 md:py-16 px-4 md:px-12">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 md:gap-12 mb-8 md:mb-12">
          {/* Brand */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5 }}
          >
            <h3 className="text-2xl md:text-3xl font-bold mb-4">ruthiksha</h3>
            <p className="text-gray-400 mb-6">
              Data Analyst turning insights into impact.
            </p>
            <p className="text-gray-400 text-sm">
              Actively seeking full-time/W2 roles.
            </p>
          </motion.div>

          {/* Quick Links */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.1 }}
          >
            <h4 className="text-lg font-semibold mb-4">Quick Links</h4>
            <div className="space-y-2">
              <a href="#home" className="block text-gray-400 transition">Home</a>
              <a href="#about" className="block text-gray-400 transition">About</a>
              <a href="#experience" className="block text-gray-400 transition">Experience</a>
              <a href="#education" className="block text-gray-400 transition">Education</a>
            </div>
          </motion.div>

          {/* Contact */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.5, delay: 0.2 }}
          >
            <h4 className="text-lg font-semibold mb-4">Get In Touch</h4>
            <div className="space-y-3">
              <a href="https://www.linkedin.com/in/ruthiksha-reddy-yenugu-505724261" target="_blank" rel="noopener noreferrer" 
                 className="flex items-center gap-3 text-gray-400 transition">
                <span>LinkedIn</span>
                <span>→</span>
              </a>
              <a href="mailto:ruthikshareddyyenugu@gmail.com" 
                 className="flex items-center gap-3 text-gray-400 transition">
                <span>ruthikshareddyyenugu@gmail.com</span>
                <span>→</span>
              </a>
              <button className="mt-4 bg-white text-black px-6 py-2.5 rounded-full text-sm transition">
                Download Resume
              </button>
            </div>
          </motion.div>
        </div>

        {/* Bottom Bar */}
        <div className="border-t border-gray-800 pt-6 md:pt-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-gray-400 text-xs md:text-sm text-center md:text-left">
            © 2025 Ruthiksha Reddy Yenugu. All rights reserved.
          </p>
          <div className="flex flex-wrap justify-center gap-3 md:gap-6 text-xs md:text-sm text-gray-400">
            <span>She/Her</span>
            <span>•</span>
            <span>Data Analyst</span>
            <span>•</span>
            <span>Available for Opportunities</span>
          </div>
        </div>
      </div>
    </footer>
  )
}
