import { motion } from 'framer-motion'
import { ExternalLink, Github } from 'lucide-react'

const Projects = () => {
  const projects = [
    {
      title: 'Customer Churn Prediction & Analytics Dashboard',
      description: 'Analyzed 50K+ telecom records to identify churn drivers via EDA (correlation heatmaps, feature importance). Built Random Forest + Logistic Regression classifier achieving 87% accuracy with GridSearchCV tuning. Automated data ingestion pipeline via n8n, connecting CRM to PostgreSQL with weekly refresh cycles. Designed interactive Power BI dashboard visualizing churn segments, revenue at risk, and retention KPIs.',
      technologies: ['Python', 'SQL', 'Scikit-learn', 'Power BI', 'n8n', 'PostgreSQL'],
      image: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?w=800&h=400&fit=crop',
      github: 'https://github.com/lohi02/telecom-churn-prediction',
      demo: 'https://github.com/lohi02/telecom-churn-prediction'
    },
    {
      title: 'Automated Data Quality & Reporting Pipeline',
      description: 'Developed end-to-end data validation framework (Great Expectations) for schema rules, null checks, and outlier detection. Integrated Langfuse tracing to monitor AI classification components; enabled prompt-level debugging and cost tracking. Reduced manual reporting effort by ~70% via scheduled ETL runs and automated PDF summary reports (ReportLab).',
      technologies: ['Python', 'n8n', 'Make', 'Langfuse', 'PostgreSQL', 'Great Expectations'],
      image: 'https://images.unsplash.com/photo-1460925895917-afdab827c52f?w=800&h=400&fit=crop',
      github: 'https://github.com',
      demo: 'https://example.com'
    }
  ]

  return (
    <section id="projects" className="bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Featured Projects</h2>
          
          <div className="grid md:grid-cols-2 gap-8 max-w-4xl mx-auto">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: index * 0.1, duration: 0.5 }}
                className="card overflow-hidden group"
              >
                <div className="relative overflow-hidden">
                  <img
                    src={project.image}
                    alt={project.title}
                    className="w-full h-48 object-cover group-hover:scale-105 transition-transform duration-300"
                  />
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex items-center justify-center gap-4">
                    <a
                      href={project.github}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white rounded-full text-gray-900 hover:bg-gray-100 transition-colors"
                    >
                      <Github size={20} />
                    </a>
                    <a
                      href={project.demo}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="p-2 bg-white rounded-full text-gray-900 hover:bg-gray-100 transition-colors"
                    >
                      <ExternalLink size={20} />
                    </a>
                  </div>
                </div>
                
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900 mb-2">{project.title}</h3>
                  <p className="text-gray-600 mb-4 line-clamp-3">{project.description}</p>
                  <div className="flex flex-wrap gap-2">
                    {project.technologies.map((tech, techIndex) => (
                      <span
                        key={techIndex}
                        className="px-2 py-1 bg-primary-50 text-primary-700 rounded text-xs font-medium"
                      >
                        {tech}
                      </span>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Projects
