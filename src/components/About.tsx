import { motion } from "motion/react";
import { GraduationCap, MapPin, Mail, Phone, ExternalLink } from "lucide-react";

const education = [
  {
    institution: "St. Josephs Institute of Technology",
    degree: "BE Computer Science Engineering",
    period: "2022 - 2026",
    location: "Chennai, India",
    gpa: "8.10",
  },
  {
    institution: "Sri Shanmuka Matric Hr. Sec School",
    degree: "HSC",
    period: "2020 - 2022",
    location: "Thiruvarur, India",
    percentage: "70%",
  },
  {
    institution: "Ashoka Sishu Vihar Matric School",
    degree: "SSLC",
    period: "2019 - 2020",
    location: "Thiruvarur, India",
    percentage: "68%",
  },
];

export default function About() {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.6, ease: [0.16, 1, 0.3, 1] },
    },
  };

  return (
    <section id="about" className="dark section-padding bg-black text-white overflow-hidden">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 lg:gap-12">
          {/* Summary */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 tracking-tighter flex items-center gap-4">
              <span className="w-12 h-px bg-accent" /> SUMMARY
            </motion.h2>
            <motion.div variants={itemVariants} className="p-6 md:p-8 bg-white/5 border border-white/10 rounded-3xl mb-8 hover:border-accent/30 transition-all backdrop-blur-sm">
              <p className="text-base md:text-lg text-white/90 leading-relaxed">
                <span className="text-accent font-semibold">Computer Science &amp; Engineering Graduate</span> with a strong foundation in full-stack development, mobile engineering, and applied machine learning. Experienced in architecting and delivering production-grade solutions across <span className="text-white font-semibold">Web</span>, <span className="text-white font-semibold">Mobile</span>, and <span className="text-white font-semibold">AI/ML</span> domains.
                Technically proficient in <span className="text-accent font-medium">Python</span>, <span className="text-accent font-medium">TypeScript</span>, <span className="text-accent font-medium">React</span>, <span className="text-accent font-medium">Flutter</span>, and <span className="text-accent font-medium">Node.js</span> — with a disciplined approach to clean code, system design, and performance optimization.
                Seeking to leverage technical expertise and cross-domain experience to contribute meaningfully to innovative, high-impact engineering teams.
              </p>
            </motion.div>
            <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 gap-6">
              <div className="flex items-center gap-4 text-white/60 dark:text-white/70 group">
                <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <Mail size={18} />
                </div>
                <span className="text-sm font-medium">gowthambalu2005@gmail.com</span>
              </div>
              <div className="flex items-center gap-4 text-white/60 dark:text-white/70 group">
                <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <Phone size={18} />
                </div>
                <span className="text-sm font-medium">+91 9025835854</span>
              </div>
              <div className="flex items-center gap-4 text-white/60 dark:text-white/70 group">
                <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <MapPin size={18} />
                </div>
                <span className="text-sm font-medium">Chennai, India</span>
              </div>
              <div className="flex items-center gap-4 text-white/60 dark:text-white/70 group">
                <div className="w-10 h-10 rounded-full bg-accent/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all duration-300">
                  <ExternalLink size={18} />
                </div>
                <a href="https://www.linkedin.com/in/gowthamb2005" target="_blank" rel="noreferrer" className="text-sm font-medium hover:text-accent transition-colors">LinkedIn Profile</a>
              </div>
            </motion.div>
          </motion.div>

          {/* Education */}
          <motion.div
            initial="hidden"
            whileInView="visible"
            viewport={{ once: true, margin: "-100px" }}
            variants={containerVariants}
          >
            <motion.h2 variants={itemVariants} className="text-3xl font-bold mb-8 tracking-tighter flex items-center gap-4">
              <span className="w-12 h-px bg-accent" /> EDUCATION
            </motion.h2>
            <div className="space-y-10">
              {education.map((edu, i) => (
                <motion.div 
                  key={i} 
                  variants={itemVariants}
                  className="relative pl-8 border-l border-white/10 dark:border-white/20 group"
                >
                  <motion.div 
                    initial={{ scale: 0 }}
                    whileInView={{ scale: 1 }}
                    viewport={{ once: true }}
                    transition={{ delay: 0.5 + (i * 0.1), duration: 0.4 }}
                    className="absolute top-0 left-[-4px] w-2 h-2 rounded-full bg-accent" 
                  />
                  <span className="text-xs font-bold text-accent tracking-widest uppercase mb-2 block group-hover:translate-x-2 transition-transform">{edu.period}</span>
                  <h3 className="text-xl font-bold mb-1 text-white group-hover:text-accent transition-colors">{edu.degree}</h3>
                  <p className="text-white/60 dark:text-white/70 font-medium mb-2">{edu.institution}</p>
                  <div className="flex flex-wrap items-center gap-3 mt-4">
                    <span className="flex items-center gap-1.5 px-3 py-1.5 rounded-full border border-white/10 text-[10px] uppercase tracking-widest font-bold text-white/60 hover:border-accent/30 transition-colors"><MapPin size={12} /> {edu.location}</span>
                    {edu.gpa && <span className="px-3 py-1.5 rounded-full border border-white/10 text-[10px] uppercase tracking-widest font-bold text-accent hover:border-accent/30 transition-colors">CGPA: {edu.gpa}</span>}
                    {edu.percentage && <span className="px-3 py-1.5 rounded-full border border-white/10 text-[10px] uppercase tracking-widest font-bold text-accent hover:border-accent/30 transition-colors">PERCENTAGE: {edu.percentage}</span>}
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
