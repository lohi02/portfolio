import { motion } from 'framer-motion'
import { GraduationCap, Award, BookOpen } from 'lucide-react'

const Education = () => {
  const education = {
    degree: 'B.Tech in Data Science',
    institution: 'NSRIT College of Engineering, Visakhapatnam',
    year: '2024',
    cgpa: '7.7 / 10'
  }

  const certifications = [
    {
      title: 'Data Science for Beginners',
      issuer: 'NASSCOM',
      icon: <Award size={24} />
    },
    {
      title: 'Data Analysis with Python',
      issuer: 'Coursera',
      icon: <BookOpen size={24} />
    },
    {
      title: 'Data Analytics Workshop',
      issuer: 'Jobaaj Learnings',
      icon: <GraduationCap size={24} />
    },
    {
      title: 'IoT',
      issuer: 'TOP Engineers',
      icon: <BookOpen size={24} />
    }
  ]

  return (
    <section id="education" className="bg-gray-50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Education & Certifications</h2>
          
          <div className="grid md:grid-cols-2 gap-8 mb-12">
            <motion.div
              initial={{ opacity: 0, x: -30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="card"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary-100 rounded-full text-primary-600">
                  <GraduationCap size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Education</h3>
              </div>
              <div className="space-y-3">
                <div>
                  <p className="font-semibold text-gray-900">{education.degree}</p>
                  <p className="text-gray-600">{education.institution}</p>
                </div>
                <div className="flex items-center gap-4 text-sm text-gray-600">
                  <span className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full">
                    {education.year}
                  </span>
                  <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full font-medium">
                    CGPA: {education.cgpa}
                  </span>
                </div>
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, x: 30 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={{ once: true }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="card"
            >
              <div className="flex items-center gap-3 mb-4">
                <div className="p-3 bg-primary-100 rounded-full text-primary-600">
                  <Award size={32} />
                </div>
                <h3 className="text-xl font-bold text-gray-900">Certifications</h3>
              </div>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.div
                    key={index}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
                    className="flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition-colors"
                  >
                    <div className="text-primary-600 mt-0.5">
                      {cert.icon}
                    </div>
                    <div>
                      <p className="font-semibold text-gray-900">{cert.title}</p>
                      <p className="text-sm text-gray-600">{cert.issuer}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Education
