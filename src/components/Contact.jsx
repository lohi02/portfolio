import { motion } from 'framer-motion'
import { Mail, Linkedin, Github, MapPin } from 'lucide-react'

const Contact = () => {
  return (
    <section id="contact" className="bg-gradient-to-br from-blue-50 via-white to-cyan-50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Get In Touch</h2>
          
          <div className="max-w-4xl mx-auto">
            <div className="text-center mb-12">
              <p className="text-lg text-gray-600 mb-8">
                I'm always open to discussing new projects, creative ideas, or opportunities to be part of your vision.
              </p>
              
              <a
                href="mailto:siripurapulokeshkumar@gmail.com"
                className="inline-flex items-center gap-2 bg-primary-600 text-white px-8 py-4 rounded-full font-semibold hover:bg-primary-700 transition-all duration-300 shadow-lg hover:shadow-xl text-lg"
              >
                <Mail size={24} />
                Say Hello
              </a>
            </div>

            <div className="grid md:grid-cols-3 gap-6">
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.2, duration: 0.5 }}
                className="card text-center"
              >
                <div className="text-primary-600 mb-3 flex justify-center">
                  <Mail size={32} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">Email</h3>
                <a
                  href="mailto:siripurapulokeshkumar@gmail.com"
                  className="text-gray-600 hover:text-primary-600 transition-colors"
                >
                  siripurapulokeshkumar@gmail.com
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.3, duration: 0.5 }}
                className="card text-center"
              >
                <div className="text-primary-600 mb-3 flex justify-center">
                  <Linkedin size={32} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">LinkedIn</h3>
                <a
                  href="https://linkedin.com/in/lokesh-lohi"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Connect with me
                </a>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: 0.4, duration: 0.5 }}
                className="card text-center"
              >
                <div className="text-primary-600 mb-3 flex justify-center">
                  <Github size={32} />
                </div>
                <h3 className="font-semibold text-gray-900 mb-2">GitHub</h3>
                <a
                  href="https://github.com"
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-gray-600 hover:text-primary-600 transition-colors"
                >
                  Check my work
                </a>
              </motion.div>
            </div>

            <motion.div
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.5, duration: 0.5 }}
              className="mt-12 text-center"
            >
              <div className="flex items-center justify-center gap-2 text-gray-600">
                <MapPin size={20} />
                <span>Hyderabad, India | +91 7013184144</span>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Contact
