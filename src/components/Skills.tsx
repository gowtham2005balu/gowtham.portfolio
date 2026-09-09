import { motion } from "motion/react";
import { Code, Layout, Database, Terminal, Settings, Users } from "lucide-react";

const skillCategories = [
  {
    title: "Languages",
    icon: <Code size={24} />,
    skills: ["Python", "JavaScript", "TypeScript", "SQL", "HTML/CSS", "C", "Java"],
  },
  {
    title: "Frameworks",
    icon: <Layout size={24} />,
    skills: ["React.js", "Flutter", "Node.js", "Express.js", "Flask", "Tailwind CSS", "Bootstrap"],
  },
  {
    title: "Tools & Technologies",
    icon: <Settings size={24} />,
    skills: ["Git & GitHub", "Vite", "Postman", "Firebase", "REST APIs", "Figma", "MySQL", "Docker"],
  },
  {
    title: "Platforms",
    icon: <Terminal size={24} />,
    skills: ["Visual Studio Code", "Vercel", "Jupyter Notebook"],
  },
  {
    title: "Soft Skills",
    icon: <Users size={24} />,
    skills: ["People Management", "Excellent Communication", "Team Work", "Problem Solving"],
  },
];

export default function Skills() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
      },
    },
  };

  const cardVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="skills" className="section-padding overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-20">
          <motion.h2
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="text-4xl md:text-6xl font-bold tracking-tighter mb-6"
          >
            SKILLS <span className="text-accent italic pr-2">SUMMARY</span>
          </motion.h2>
          <motion.div
            initial={{ opacity: 0, scaleX: 0 }}
            whileInView={{ opacity: 1, scaleX: 1 }}
            viewport={{ once: true }}
            transition={{ duration: 1, delay: 0.2 }}
            className="w-24 h-1 bg-accent mx-auto"
          />
        </div>

        <motion.div 
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: "-100px" }}
          variants={containerVariants}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {skillCategories.map((category, i) => (
            <motion.div
              key={i}
              variants={cardVariants}
              whileHover={{ 
                y: -10,
                transition: { duration: 0.3 }
              }}
              className="p-8 bg-primary/5 border border-primary/10 rounded-3xl hover:shadow-xl transition-all group relative overflow-hidden"
            >
              <motion.div 
                whileHover={{ rotate: [0, -10, 10, 0] }}
                className="w-14 h-14 rounded-2xl bg-accent/5 flex items-center justify-center text-accent mb-6 group-hover:bg-accent group-hover:text-white transition-all"
              >
                {category.icon}
              </motion.div>
              <h3 className="text-xl font-bold mb-6 tracking-tight">{category.title}</h3>
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, j) => (
                  <motion.span
                    key={j}
                    initial={{ opacity: 0, scale: 0.8 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.3 + (j * 0.05) }}
                    whileHover={{ scale: 1.1, backgroundColor: "var(--accent)", color: "white" }}
                    className="px-4 py-2 bg-primary/10 dark:bg-primary/10 text-primary dark:text-primary/80 text-sm font-medium rounded-full transition-colors cursor-default"
                  >
                    {skill}
                  </motion.span>
                ))}
              </div>
              
              {/* Subtle background glow */}
              <div className="absolute -bottom-10 -right-10 w-32 h-32 bg-accent/5 rounded-full blur-2xl opacity-0 group-hover:opacity-100 transition-opacity" />
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
