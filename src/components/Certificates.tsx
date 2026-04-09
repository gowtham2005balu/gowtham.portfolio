import { motion } from "motion/react";
import { Award, CheckCircle } from "lucide-react";

const certificates = [
  { name: "Python for Data Science", issuer: "NPTEL" },
  { name: "Robotic Process Automation", issuer: "UIPATH" },
  { name: "Introduction to Data Science", issuer: "CISCO" },
  { name: "Fundamentals of Networking", issuer: "CISCO" },
];

const achievements = [
  { title: "Won 2nd Price RPA Hackathon", description: "Recognized for innovative automation solutions." },
  { title: "Top 5 In Zoho Hackathon", description: "Competed among top developers in a high-stakes coding event." },
];

export default function Certificates() {
  return (
    <section id="certificates" className="dark section-padding bg-black text-white">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          {/* Certificates */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-3xl font-bold mb-10 tracking-tighter flex items-center gap-4">
              <span className="w-12 h-px bg-accent" /> CERTIFICATES
            </h2>
            <div className="space-y-6">
              {certificates.map((cert, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, x: -20 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.5 }}
                  whileHover={{ x: 10 }}
                  className="flex items-center gap-6 p-6 bg-white/5 border border-white/10 rounded-2xl hover:border-accent/30 transition-all group cursor-default"
                >
                  <motion.div 
                    whileHover={{ scale: 1.2, rotate: 15 }}
                    className="w-12 h-12 rounded-xl bg-accent/5 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all"
                  >
                    <Award size={24} />
                  </motion.div>
                  <div>
                    <h3 className="text-lg font-bold mb-1 tracking-tight text-white group-hover:text-accent transition-colors">{cert.name}</h3>
                    <p className="text-sm font-medium text-white/40 dark:text-white/50 uppercase tracking-widest">{cert.issuer}</p>
                  </div>
                </motion.div>
              ))}
            </div>
          </motion.div>

          {/* Achievements */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8, delay: 0.2, ease: [0.16, 1, 0.3, 1] }}
          >
            <h2 className="text-3xl font-bold mb-10 tracking-tighter flex items-center gap-4">
              <span className="w-12 h-px bg-accent" /> ACHIEVEMENTS
            </h2>
            <div className="space-y-8">
              {achievements.map((ach, i) => (
                <motion.div 
                  key={i} 
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: 0.4 + (i * 0.15), duration: 0.6 }}
                  className="relative pl-12 group"
                >
                  <motion.div 
                    whileInView={{ scale: [1, 1.2, 1] }}
                    transition={{ delay: 0.4 + (i * 0.15) + 0.2, duration: 0.5 }}
                    className="absolute top-0 left-0 w-8 h-8 rounded-full bg-accent/10 flex items-center justify-center text-accent group-hover:bg-accent group-hover:text-white transition-all"
                  >
                    <CheckCircle size={18} />
                  </motion.div>
                  <h3 className="text-xl font-bold mb-2 tracking-tight text-white group-hover:text-accent transition-colors">{ach.title}</h3>
                  <p className="text-white/60 dark:text-white/70 leading-relaxed">{ach.description}</p>
                </motion.div>
              ))}
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
