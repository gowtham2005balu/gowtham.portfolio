import { motion } from "motion/react";
import { Github, ExternalLink } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { projects } from "../constants";

export default function Projects() {
  const navigate = useNavigate();

  return (
    <section id="projects" className="section-padding">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            FEATURED <span className="text-accent italic pr-2">PROJECTS</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-24 h-1 bg-accent mx-auto"
          />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-12">
          {projects.map((project, i) => (
            <motion.div
              key={i}
              initial={{ opacity: 0, y: 50 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, margin: "-100px" }}
              transition={{ duration: 0.8, delay: i * 0.1, ease: [0.16, 1, 0.3, 1] }}
              whileHover={{ y: -10, transition: { duration: 0.3 } }}
              onClick={() => navigate(`/project/${project.id}`)}
              className="group p-10 bg-primary/5 border border-primary/10 rounded-[3rem] hover:shadow-2xl hover:border-accent/30 transition-all relative overflow-hidden cursor-pointer"
            >
              {/* Animated Background Light Effects */}
              <motion.div
                className="absolute inset-0 opacity-0 group-hover:opacity-100 transition-opacity duration-700 pointer-events-none"
                initial={false}
              >
                <motion.div
                  animate={{
                    scale: [1, 1.2, 1],
                    rotate: [0, 90, 180, 270, 360],
                  }}
                  transition={{
                    duration: 15,
                    repeat: Infinity,
                    ease: "linear",
                  }}
                  className={`absolute -top-1/2 -left-1/2 w-full h-full bg-gradient-to-br from-accent/10 via-transparent to-transparent blur-[100px]`}
                />
                <motion.div
                  animate={{
                    x: ["-20%", "20%", "-20%"],
                    y: ["-20%", "20%", "-20%"],
                  }}
                  transition={{
                    duration: 8,
                    repeat: Infinity,
                    ease: "easeInOut",
                  }}
                  className={`absolute top-0 right-0 w-64 h-64 rounded-full blur-[80px] opacity-30 ${project.color.split(' ')[0]}`}
                />
              </motion.div>

              <div className="block relative h-64 mb-8 overflow-hidden rounded-3xl z-10">
                <motion.img
                  whileHover={{ scale: 1.1 }}
                  transition={{ duration: 0.6 }}
                  src={project.image}
                  alt={project.title}
                  className="w-full h-full object-cover"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-black/60 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex items-end p-6">
                  <div className={`w-12 h-12 rounded-xl ${project.color} flex items-center justify-center backdrop-blur-md`}>
                    {project.icon}
                  </div>
                </div>
              </div>

              <div className="mb-8 relative z-10">
                <span className="text-xs font-bold text-accent tracking-widest uppercase mb-2 block">{project.subtitle}</span>
                <h3 className="text-3xl font-bold mb-4 tracking-tight group-hover:text-accent transition-colors">{project.title}</h3>
                <p className="text-primary/80 dark:text-primary/60 leading-relaxed mb-8">
                  {project.description}
                </p>
                <div className="flex flex-wrap gap-2">
                  {project.tech.map((t, j) => (
                    <motion.span 
                      key={j} 
                      initial={{ opacity: 0, scale: 0.8 }}
                      whileInView={{ opacity: 1, scale: 1 }}
                      transition={{ delay: 0.3 + (j * 0.05) }}
                      className="px-4 py-1.5 bg-primary/10 dark:bg-primary/10 text-primary/70 dark:text-primary/40 text-xs font-bold rounded-full"
                    >
                      {t}
                    </motion.span>
                  ))}
                </div>
              </div>
              <div className="flex items-center gap-6 pt-8 border-t border-primary/5 dark:border-primary/10 relative z-10">
                <motion.a 
                  whileHover={{ x: 5 }}
                  href="#" 
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 text-sm font-bold hover:text-accent transition-colors"
                >
                  <Github size={18} /> Source Code
                </motion.a>
                <motion.a 
                  whileHover={{ x: 5 }}
                  href="#" 
                  onClick={(e) => e.stopPropagation()}
                  className="flex items-center gap-2 text-sm font-bold hover:text-accent transition-colors"
                >
                  <ExternalLink size={18} /> Live Demo
                </motion.a>
              </div>
              
              {/* Subtle background decoration */}
              <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-accent/5 rounded-full blur-3xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

