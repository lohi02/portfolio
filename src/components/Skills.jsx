import { motion } from 'framer-motion'

const Skills = () => {
  const skillCategories = [
    {
      title: 'Data Analysis',
      proficiency: 90,
      skills: ['Pandas', 'NumPy', 'SciPy', 'Matplotlib', 'Seaborn', 'Plotly', 'EDA']
    },
    {
      title: 'Machine Learning',
      proficiency: 75,
      skills: ['Scikit-learn', 'XGBoost', 'Feature Engineering', 'Model Evaluation', 'Python']
    },
    {
      title: 'Databases & SQL',
      proficiency: 85,
      skills: ['PostgreSQL', 'MySQL', 'SQLite', 'MS SQL Server', 'ETL', 'SQL Queries']
    },
    {
      title: 'Automation & LLM',
      proficiency: 80,
      skills: ['n8n', 'Make', 'Zapier', 'Langfuse', 'Prompt Engineering', 'Context Engineering']
    },
    {
      title: 'Visualization & BI',
      proficiency: 85,
      skills: ['Power BI', 'Tableau', 'Excel (Advanced)', 'Data Visualization', 'Dashboards']
    },
    {
      title: 'Developer Tools',
      proficiency: 75,
      skills: ['Git', 'GitHub', 'VS Code', 'Jupyter Notebook', 'Docker (Basics)', 'Promptfoo']
    }
  ]

  return (
    <section id="skills" className="bg-gray-50">
      <div className="section-container">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.6 }}
        >
          <h2 className="section-title">Skills & Expertise</h2>
          
          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
            {skillCategories.map((category, categoryIndex) => (
              <motion.div
                key={categoryIndex}
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: categoryIndex * 0.1, duration: 0.5 }}
                className="card"
              >
                <h3 className="text-xl font-bold text-gray-900 mb-4 pb-2 border-b-2 border-primary-200">
                  {category.title}
                </h3>
                <div className="mb-4">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-sm font-medium text-gray-600">Proficiency</span>
                    <span className="text-sm font-bold text-primary-600">{category.proficiency}%</span>
                  </div>
                  <motion.div
                    initial={{ width: 0 }}
                    whileInView={{ width: `${category.proficiency}%` }}
                    viewport={{ once: true }}
                    transition={{ delay: categoryIndex * 0.1 + 0.3, duration: 0.8 }}
                    className="h-2 bg-gray-200 rounded-full overflow-hidden"
                  >
                    <div className="h-full bg-gradient-to-r from-primary-500 to-primary-600 rounded-full" style={{ width: '100%' }} />
                  </motion.div>
                </div>
                <div className="flex flex-wrap gap-2">
                  {category.skills.map((skill, skillIndex) => (
                    <span
                      key={skillIndex}
                      className="px-3 py-1 bg-primary-50 text-primary-700 rounded-full text-sm font-medium hover:bg-primary-100 transition-colors duration-200"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </section>
  )
}

export default Skills
