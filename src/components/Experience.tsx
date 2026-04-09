import { motion } from "motion/react";
import { Briefcase, MapPin, Calendar, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { experiences } from "../constants";

export default function Experience() {
  const navigate = useNavigate();

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="experience" className="section-padding bg-secondary text-primary overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="flex flex-col md:flex-row justify-between items-start mb-20 gap-8">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-4">
              WORK <span className="text-accent italic pr-2">EXPERIENCE</span>
            </h2>
            <p className="text-primary/70 dark:text-primary/40 max-w-md">
              My professional journey and the companies where I've contributed my skills and learned new technologies.
            </p>
          </motion.div>
          <motion.div
            initial={{ opacity: 0, scale: 0.8, rotate: -20 }}
            whileInView={{ opacity: 1, scale: 1, rotate: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, type: "spring" }}
            className="w-20 h-20 rounded-full bg-accent flex items-center justify-center text-white shadow-xl shadow-accent/20"
          >
            <Briefcase size={32} />
          </motion.div>
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="space-y-12"
        >
          {experiences.map((exp, i) => (
            <motion.div
              key={i}
              variants={itemVariants}
              onClick={() => navigate(`/experience/${exp.id}`)}
              className="group relative p-8 md:p-12 border border-primary/10 rounded-[2rem] bg-primary/5 transition-all duration-500 cursor-pointer hover:border-accent/30 hover:shadow-lg hover:shadow-accent/5"
            >
              <div className="flex flex-col md:flex-row justify-between items-start gap-6 mb-10">
                <div>
                  <h3 className="text-2xl md:text-3xl font-bold mb-2 text-accent group-hover:text-accent/80 transition-colors">{exp.role}</h3>
                  <div className="flex flex-wrap items-center gap-4 text-primary/80 dark:text-primary/60 font-medium">
                    <span className="flex items-center gap-2"><Briefcase size={16} /> {exp.company}</span>
                    <span className="flex items-center gap-2"><MapPin size={16} /> {exp.location}</span>
                    <span className="flex items-center gap-2"><Calendar size={16} /> {exp.period}</span>
                  </div>
                </div>
                <motion.div 
                  whileHover={{ scale: 1.1, rotate: 45 }}
                  className="w-12 h-12 rounded-full border border-primary/20 flex items-center justify-center text-primary/40 group-hover:text-accent group-hover:border-accent transition-all"
                >
                  <ExternalLink size={20} />
                </motion.div>
              </div>
              <ul className="space-y-4">
                {exp.description.map((item, j) => (
                  <motion.li 
                    key={j} 
                    initial={{ opacity: 0, x: -10 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + (j * 0.1) }}
                    className="flex items-start gap-4 text-primary/70 leading-relaxed"
                  >
                    <div className="w-1.5 h-1.5 rounded-full bg-accent mt-2.5 shrink-0" />
                    {item}
                  </motion.li>
                ))}
              </ul>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
