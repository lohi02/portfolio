import { motion } from 'framer-motion'
import { ArrowRight, Github, Linkedin, Mail, ExternalLink } from 'lucide-react'

const Hero = () => {
  return (
    <section id="home" className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-50 via-white to-cyan-50 pt-16">
      <div className="section-container">
        <div className="text-center">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8 }}
          >
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-4">
              S. Lokesh Kumar
            </h1>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.8 }}
              className="text-xl md:text-2xl text-gray-600 mb-8"
            >
              Data Analyst | Data Engineer | Python & SQL Developer
            </motion.p>
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.8 }}
              className="text-lg text-gray-500 mb-12 max-w-2xl mx-auto"
            >
              Results-driven Data Science graduate with hands-on experience in data analysis, 
              Python development, and workflow automation. Building end-to-end data pipelines, 
              EDA, and deploying AI-powered automation using n8n and Make.
            </motion.p>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.7, duration: 0.8 }}
            className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-12"
          >
            <a
              href="#contact"
              className="group bg-primary-600 text-white px-8 py-3 rounded-full font-semibold hover:bg-primary-700 transition-all duration-300 flex items-center gap-2 shadow-lg hover:shadow-xl"
            >
              Get In Touch
              <ArrowRight className="group-hover:translate-x-1 transition-transform" size={20} />
            </a>
            <a
              href="#projects"
              className="px-8 py-3 rounded-full font-semibold border-2 border-primary-600 text-primary-600 hover:bg-primary-50 transition-all duration-300"
            >
              View Projects
            </a>
            <a
              href="https://linkedin.com/in/lokesh-lohi"
              target="_blank"
              rel="noopener noreferrer"
              className="px-8 py-3 rounded-full font-semibold border-2 border-gray-600 text-gray-700 hover:bg-gray-100 transition-all duration-300 flex items-center gap-2"
            >
              <ExternalLink size={18} />
              View LinkedIn
            </a>
          </motion.div>

          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.9, duration: 0.8 }}
            className="flex items-center justify-center gap-6"
          >
            <a
              href="https://github.com/lohi02"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-primary-600 transition-colors duration-300"
            >
              <Github size={28} />
            </a>
            <a
              href="https://linkedin.com/in/lokesh-lohi"
              target="_blank"
              rel="noopener noreferrer"
              className="text-gray-600 hover:text-primary-600 transition-colors duration-300"
            >
              <Linkedin size={28} />
            </a>
            <a
              href="mailto:siripurapulokeshkumar@gmail.com"
              className="text-gray-600 hover:text-primary-600 transition-colors duration-300"
            >
              <Mail size={28} />
            </a>
          </motion.div>
        </div>
      </div>
    </section>
  )
}

export default Hero
