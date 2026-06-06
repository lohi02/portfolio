import { motion } from 'framer-motion'
import { Code, Zap, Users, Target } from 'lucide-react'

const About = () => {
  const values = [
    {
      icon: <Code size={32} />,
      title: 'Data Analysis',
      description: 'Expert in collecting, cleaning, and preprocessing data using Python (Pandas, NumPy) for quality insights.'
    },
    {
      icon: <Zap size={32} />,
      title: 'Automation',
      description: 'Building automated data pipelines and workflows using n8n, Make, and Zapier for efficiency.'
    },
    {
      icon: <Users size={32} />,
      title: 'LLM Engineering',
      description: 'Skilled in prompt engineering, context engineering, and LLM observability using Langfuse.'
    },
    {
      icon: <Target size={32} />,
      title: 'Data-Driven',
      description: 'Transforming raw data into actionable insights through EDA and visualization.'
    }
  ]

  return (
    <section id="about" className="bg-white">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">About Me</h2>
          
          <div className="grid md:grid-cols-2 gap-12 items-center mb-16">
            <div>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                I'm a results-driven Data Science graduate with hands-on experience in data analysis, 
                Python development, and workflow automation. Currently working as a Data Analyst Intern 
                at Aispry Technologies, where I build end-to-end data pipelines, perform exploratory 
                data analysis, and deploy AI-powered automation using n8n and Make.
              </p>
              <p className="text-lg text-gray-600 mb-6 leading-relaxed">
                My expertise spans data collection, cleaning, and preprocessing using Python (Pandas, NumPy), 
                building automated data pipelines, and designing optimized SQL queries for ETL operations. 
                I'm also skilled in prompt engineering and context engineering to optimize LLM outputs, 
                with experience in LLM observability using Langfuse.
              </p>
              <p className="text-lg text-gray-600 leading-relaxed">
                I hold a B.Tech in Data Science from NSRIT College of Engineering with a CGPA of 7.7/10 
                and have completed certifications in Data Science, Data Analysis with Python, and IoT. 
                I'm passionate about transforming raw data into actionable insights and building scalable 
                data solutions.
              </p>
            </div>
            
            <div className="grid grid-cols-2 gap-4">
              {values.map((value, index) => (
                <motion.div
                  key={index}
                  initial={{ opacity: 0, scale: 0.9 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  transition={{ delay: index * 0.1, duration: 0.5 }}
                  className="card text-center"
                >
                  <div className="text-primary-600 mb-3 flex justify-center">
                    {value.icon}
                  </div>
                  <h3 className="font-semibold text-gray-900 mb-2">{value.title}</h3>
                  <p className="text-sm text-gray-600">{value.description}</p>
                </motion.div>
              ))}
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default About
