import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Download, Github, Linkedin, Mail } from "lucide-react";
import { useRef } from "react";

export default function Hero() {
  const name = "GOWTHAM B";
  const containerRef = useRef<HTMLElement>(null);
  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end start"]
  });

  const y1 = useTransform(scrollYProgress, [0, 1], [0, 200]);
  const y2 = useTransform(scrollYProgress, [0, 1], [0, -150]);
  const opacity = useTransform(scrollYProgress, [0, 0.5], [1, 0]);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 30 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.8,
        ease: [0.16, 1, 0.3, 1],
      },
    },
  };

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden section-padding pt-32"
    >
      {/* Background Gradients with Parallax */}
      <div className="absolute top-0 left-0 w-full h-full -z-10 pointer-events-none">
        <motion.div 
          style={{ y: y1 }}
          animate={{ 
            x: [0, 50, 0], 
            scale: [1, 1.1, 1]
          }}
          transition={{ duration: 20, repeat: Infinity, ease: "linear" }}
          className="absolute top-1/4 left-1/4 w-[40vw] h-[40vw] bg-accent/10 rounded-full blur-[120px]" 
        />
        <motion.div 
          style={{ y: y2 }}
          animate={{ 
            x: [0, -40, 0], 
            scale: [1, 1.2, 1]
          }}
          transition={{ duration: 25, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-1/4 right-1/4 w-[35vw] h-[35vw] bg-accent/5 rounded-full blur-[100px]" 
        />
      </div>

      <motion.div 
        style={{ opacity }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl w-full text-center z-10"
      >
        <motion.div variants={itemVariants}>
          <motion.span 
            className="inline-block px-4 py-1.5 mb-6 text-xs font-semibold tracking-widest text-accent uppercase bg-accent/5 border border-accent/10 rounded-full"
          >
            Computer Science Engineer
          </motion.span>
        </motion.div>
        
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-8xl font-bold tracking-tighter mb-6 leading-tight flex justify-center flex-wrap gap-x-4 text-text-adaptive"
        >
          {name.split(" ").map((word, i) => (
            <span key={i} className={`inline-block ${word === "B" ? "overflow-visible" : "overflow-hidden"}`}>
              <motion.span
                initial={{ y: "100%" }}
                animate={{ y: 0 }}
                transition={{ 
                  duration: 1, 
                  delay: 0.5 + (i * 0.1), 
                  ease: [0.16, 1, 0.3, 1] 
                }}
                className={`inline-block ${word === "B" ? "text-accent italic pr-4" : ""}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-lg md:text-xl text-text-adaptive max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
        >
          Final-year B.E student specializing in App Development, UI/UX, Machine Learning, and Web Development. 
          Passionate about building smart, data-driven solutions.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-4"
        >
          <motion.a
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            className="px-8 py-4 bg-primary text-secondary rounded-full font-medium flex items-center gap-2 hover:bg-primary/90 transition-all shadow-xl shadow-primary/10"
          >
            View Projects <ArrowRight size={18} />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05, y: -5 }}
            whileTap={{ scale: 0.95 }}
            href="mailto:gowthambalu2005@gmail.com"
            className="px-8 py-4 border border-primary/10 rounded-full font-medium flex items-center gap-2 hover:bg-primary/5 transition-all"
          >
            Get in Touch <Mail size={18} />
          </motion.a>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-16 flex justify-center gap-8 text-text-adaptive"
        >
          {[
            { icon: <Github size={24} />, href: "https://github.com/gowtham2005balu" },
            { icon: <Linkedin size={24} />, href: "https://www.linkedin.com/in/gowthamb2005" },
            { icon: <Mail size={24} />, href: "mailto:gowthambalu2005@gmail.com" }
          ].map((social, i) => (
            <motion.a
              key={i}
              whileHover={{ scale: 1.2, color: "var(--color-accent)", y: -5 }}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="transition-colors"
            >
              {social.icon}
            </motion.a>
          ))}
        </motion.div>
      </motion.div>

      {/* Scroll Indicator */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 1.5, duration: 1 }}
        className="absolute bottom-4 left-1/2 -translate-x-1/2 flex flex-col items-center gap-2 text-[#0a0a0a] opacity-40 dark:text-white dark:opacity-40"
      >
        <span className="text-[10px] uppercase tracking-widest font-bold">Scroll</span>
        <div className="w-px h-12 bg-primary/30 relative overflow-hidden">
          <motion.div 
            animate={{ top: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-accent"
          />
        </div>
      </motion.div>
    </section>
  );
}
