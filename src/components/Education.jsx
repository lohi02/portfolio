import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { GraduationCap, Award, BookOpen, X, Maximize2, ImageOff } from 'lucide-react'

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
      icon: <Award size={24} />,
      image: '/certificates/data-science-nasscom.jpg'
    },
    {
      title: 'Data Analysis with Python',
      issuer: 'Coursera',
      icon: <BookOpen size={24} />,
      image: '/certificates/data-analysis-coursera.jpg'
    },
    {
      title: 'Data Analytics Workshop',
      issuer: 'Jobaaj Learnings',
      icon: <GraduationCap size={24} />,
      image: '/certificates/data-analytics-jobaaj.jpg'
    },
    {
      title: 'IoT',
      issuer: 'TOP Engineers',
      icon: <BookOpen size={24} />,
      image: '/certificates/iot-top-engineers.jpg'
    }
  ]

  const [selectedCert, setSelectedCert] = useState(null)
  const [imageError, setImageError] = useState(false)

  const openCert = (cert) => {
    setImageError(false)
    setSelectedCert(cert)
  }

  const closeCert = () => setSelectedCert(null)

  useEffect(() => {
    const handleKeyDown = (e) => {
      if (e.key === 'Escape') closeCert()
    }
    if (selectedCert) {
      document.addEventListener('keydown', handleKeyDown)
      document.body.style.overflow = 'hidden'
    }
    return () => {
      document.removeEventListener('keydown', handleKeyDown)
      document.body.style.overflow = ''
    }
  }, [selectedCert])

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
              <p className="text-sm text-gray-500 mb-3">Click a certificate to view it.</p>
              <div className="space-y-3">
                {certifications.map((cert, index) => (
                  <motion.button
                    key={index}
                    type="button"
                    onClick={() => openCert(cert)}
                    initial={{ opacity: 0, y: 10 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.4 + index * 0.1, duration: 0.4 }}
                    className="group w-full flex items-start gap-3 p-3 bg-gray-50 rounded-lg hover:bg-primary-50 hover:ring-1 hover:ring-primary-200 transition-colors text-left cursor-pointer focus:outline-none focus:ring-2 focus:ring-primary-400"
                    aria-label={`View ${cert.title} certificate`}
                  >
                    <div className="text-primary-600 mt-0.5">
                      {cert.icon}
                    </div>
                    <div className="flex-1">
                      <p className="font-semibold text-gray-900">{cert.title}</p>
                      <p className="text-sm text-gray-600">{cert.issuer}</p>
                    </div>
                    <Maximize2
                      size={16}
                      className="text-gray-400 mt-1 opacity-0 group-hover:opacity-100 transition-opacity"
                    />
                  </motion.button>
                ))}
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>

      <AnimatePresence>
        {selectedCert && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.2 }}
            className="fixed inset-0 z-[100] flex items-center justify-center bg-black/70 backdrop-blur-sm p-4"
            onClick={closeCert}
            role="dialog"
            aria-modal="true"
            aria-label={`${selectedCert.title} certificate`}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.9, y: 20 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.9, y: 20 }}
              transition={{ duration: 0.25 }}
              className="relative bg-white rounded-xl shadow-2xl max-w-3xl w-full max-h-[90vh] overflow-hidden flex flex-col"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-start justify-between gap-4 p-5 border-b border-gray-100">
                <div>
                  <h3 className="text-lg font-bold text-gray-900">{selectedCert.title}</h3>
                  <p className="text-sm text-gray-600">{selectedCert.issuer}</p>
                </div>
                <button
                  type="button"
                  onClick={closeCert}
                  className="p-2 -m-2 rounded-full text-gray-500 hover:bg-gray-100 hover:text-gray-900 transition-colors focus:outline-none focus:ring-2 focus:ring-primary-400"
                  aria-label="Close certificate"
                >
                  <X size={22} />
                </button>
              </div>

              <div className="p-5 overflow-auto bg-gray-50 flex items-center justify-center">
                {imageError ? (
                  <div className="flex flex-col items-center justify-center text-center text-gray-500 py-16 px-6">
                    <ImageOff size={48} className="mb-4 text-gray-400" />
                    <p className="font-medium text-gray-700">Certificate image not available yet</p>
                    <p className="text-sm mt-1">
                      Add the image at{' '}
                      <code className="px-1.5 py-0.5 bg-gray-200 rounded text-gray-800">
                        public{selectedCert.image}
                      </code>
                    </p>
                  </div>
                ) : (
                  <img
                    src={selectedCert.image}
                    alt={`${selectedCert.title} certificate`}
                    onError={() => setImageError(true)}
                    className="max-w-full max-h-[70vh] object-contain rounded-lg"
                  />
                )}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  )
}

export default Education
