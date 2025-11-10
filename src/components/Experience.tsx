import { motion } from 'framer-motion'

export default function Experience() {
  const experiences = [
    {
      company: "Huntington National Bank",
      role: "Data Analyst",
      period: "May 2024 - May 2025",
      duration: "1 Year 1 Month",
      location: "United States · Remote",
      color: "from-green-400 to-emerald-500",
      achievements: [
        "Developed comprehensive fraud analytics system processing 2M+ daily transactions, achieving 60% reduction in fraud losses ($15M+ annual savings) through real-time pattern recognition",
        "Architected data processing infrastructure using Apache Airflow and AWS Redshift, reducing query execution time by 85% with sub-second alert capabilities",
        "Implemented statistical modeling framework improving fraud detection accuracy from 72% to 94% precision while reducing false positives by 45%",
        "Created executive-level analytics dashboard suite featuring 15+ interactive Power BI reports with DAX calculations and predictive trend analysis",
        "Engineered production-grade ETL pipelines handling 50GB+ daily data with 99.8% processing accuracy and automated quality checks"
      ]
    },
    {
      company: "Apollo Hospitals",
      role: "Data Analyst",
      period: "Oct 2022 - Jul 2023",
      duration: "10 Months",
      location: "Hyderabad, India · Hybrid",
      color: "from-blue-400 to-cyan-500",
      achievements: [
        "Developed predictive analytics framework analyzing 100K+ patient EMR records, contributing to 35% reduction in hospital readmission rates and $2M+ annual cost savings",
        "Engineered automated clinical analytics system integrating real-time patient monitoring data, improving patient outcome predictions by 28% accuracy",
        "Built comprehensive healthcare BI platform using Python, PostgreSQL, and Tableau, processing multi-structured medical data for population health insights",
        "Created real-time operational analytics dashboards monitoring 25+ critical hospital KPIs with automated alerting and trend analysis",
        "Established automated reporting infrastructure using Apache Airflow, reducing manual reporting effort by 80%"
      ]
    },
    {
      company: "Aditya Birla Sun Life Insurance",
      role: "Associate Data Analyst",
      period: "Aug 2020 - Sep 2022",
      duration: "2 Years 2 Months",
      location: "Hyderabad, India · Hybrid",
      color: "from-purple-400 to-pink-500",
      achievements: [
        "Architected automated claims processing analytics system achieving 70% reduction in processing time while maintaining 98% accuracy across 10K+ monthly claims",
        "Developed comprehensive fraud detection analytics reducing fraudulent payouts by $1.2M annually through data-driven investigation protocols",
        "Engineered enterprise-scale ETL infrastructure using Informatica and Apache NiFi, integrating 15+ disparate data sources with 99.7% data quality",
        "Implemented predictive analytics for claims forecasting with 92% accuracy, optimizing resource allocation during peak periods",
        "Built comprehensive Tableau analytics ecosystem featuring 20+ interactive dashboards for claims monitoring and risk assessment"
      ]
    }
  ]

  return (
    <section id="experience" className="min-h-screen bg-[#f5f5f5] py-12 md:py-24 px-4 md:px-12">
      <div className="max-w-6xl mx-auto">
        {/* Section Header */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.5 }}
          className="mb-12 md:mb-20 text-center"
        >
          <span className="text-xs md:text-sm text-gray-500 uppercase tracking-wider">Career Journey</span>
          <h2 className="text-4xl md:text-6xl font-bold text-black mt-4">
            Professional <span className="text-gray-400">Experience</span>
          </h2>
        </motion.div>

        {/* Timeline */}
        <div className="relative">
          {/* Vertical Line */}
          <div className="hidden md:block absolute left-8 top-0 bottom-0 w-0.5 bg-gray-300"></div>

          <div className="space-y-8 md:space-y-12">
            {experiences.map((exp, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -30 }}
                whileInView={{ opacity: 1, x: 0 }}
                viewport={{ once: true }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
                className="relative"
              >
                {/* Timeline Dot */}
                <div className={`hidden md:block absolute left-8 top-8 w-4 h-4 rounded-full bg-gradient-to-r ${exp.color} transform -translate-x-1/2 border-4 border-[#f5f5f5] z-10`}></div>

                {/* Content Card */}
                <div className="md:ml-20 bg-white rounded-2xl md:rounded-3xl p-6 md:p-8">
                  <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                    <div>
                      <div className={`inline-block px-3 py-1 rounded-full text-xs font-semibold text-white bg-gradient-to-r ${exp.color} mb-3`}>
                        {exp.duration}
                      </div>
                      <h3 className="text-xl md:text-2xl font-bold text-black mb-1">{exp.role}</h3>
                      <p className="text-base md:text-lg font-semibold text-gray-700 mb-2">{exp.company}</p>
                      <p className="text-xs md:text-sm text-gray-500">{exp.location}</p>
                    </div>
                    <div className="mt-3 md:mt-0 text-left md:text-right">
                      <p className="text-sm text-gray-600 font-medium">{exp.period}</p>
                    </div>
                  </div>
                  
                  <div className="mt-6 space-y-2.5">
                    {exp.achievements.map((achievement, idx) => (
                      <div key={idx} className="flex items-start gap-3">
                        <div className={`w-1.5 h-1.5 rounded-full bg-gradient-to-r ${exp.color} mt-2 flex-shrink-0`}></div>
                        <p className="text-gray-700 text-sm md:text-base leading-relaxed">{achievement}</p>
                      </div>
                    ))}
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}
