import { motion, useScroll, useTransform } from "motion/react";
import { ArrowRight, Code, Database, Globe, Linkedin, Mail, Palette, Smartphone, Github } from "lucide-react";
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

  // Floating nodes data matching the image
  const floatingNodes = [
    { icon: <Code size={32} className="text-accent" />, top: "25%", left: "15%", delay: 0 },
    { icon: <span className="text-2xl font-bold text-accent font-mono">AI</span>, top: "55%", left: "12%", delay: 1 },
    { icon: <Database size={28} className="text-accent" />, top: "75%", left: "22%", delay: 2 },
    { icon: <Smartphone size={32} className="text-accent" />, top: "28%", right: "15%", delay: 1.5 },
    { icon: <Palette size={32} className="text-accent" />, top: "52%", right: "12%", delay: 0.5 },
    { icon: <Globe size={32} className="text-accent" />, top: "72%", right: "22%", delay: 2.5 },
  ];

  return (
    <section 
      ref={containerRef}
      className="min-h-screen flex flex-col justify-center items-center relative overflow-hidden section-padding pt-32 bg-black transition-colors duration-500"
    >
      {/* Abstract Tech Background Elements */}
      <div className="absolute inset-0 z-0 overflow-hidden pointer-events-none mix-blend-screen">
        
        {/* Connecting Lines (Simulated via SVG) */}
        <svg className="absolute inset-0 w-full h-full opacity-30" xmlns="http://www.w3.org/2000/svg">
          <path d="M 0 500 Q 300 400 450 600 T 1000 500" fill="transparent" stroke="#10b981" strokeWidth="1" strokeDasharray="5,5" />
          <path d="M 0 300 C 200 800, 800 200, 1500 500" fill="transparent" stroke="#10b981" strokeWidth="1" opacity="0.5" />
          <path d="M 1500 800 C 1200 400, 500 900, 0 700" fill="transparent" stroke="#10b981" strokeWidth="1" opacity="0.3" strokeDasharray="10,10" />
        </svg>

        {/* Perspective Grid Background */}
        <div className="absolute bottom-0 w-full h-[60vh] perspective-[1000px] flex items-end">
          <div className="w-full h-full [transform:rotateX(75deg)_translateZ(-100px)] origin-bottom bg-[linear-gradient(to_right,rgba(16,185,129,0.1)_1px,transparent_1px),linear-gradient(to_bottom,rgba(16,185,129,0.1)_1px,transparent_1px)] bg-[size:4rem_4rem]"></div>
        </div>
      </div>

      {/* Background Gradients */}
      <div className="absolute top-0 left-0 w-full h-full z-0 pointer-events-none">
        <motion.div 
          style={{ y: y1 }}
          animate={{ x: [0, 40, 0] }}
          transition={{ duration: 15, repeat: Infinity, ease: "linear" }}
          className="absolute top-[-10%] left-[-10%] w-[50vw] h-[50vw] bg-accent/10 rounded-full blur-[150px]" 
        />
        <motion.div 
          style={{ y: y2 }}
          animate={{ x: [0, -40, 0] }}
          transition={{ duration: 18, repeat: Infinity, ease: "linear" }}
          className="absolute bottom-[-10%] right-[-10%] w-[40vw] h-[40vw] bg-accent/5 rounded-full blur-[150px]" 
        />
      </div>

      {/* Floating 3D Nodes */}
      {floatingNodes.map((node, i) => (
        <motion.div
          key={i}
          className="absolute z-10 hidden md:flex items-center justify-center w-20 h-20 bg-black/60 backdrop-blur-md rounded-[1.5rem] border border-accent/20 shadow-[0_0_30px_-5px_rgba(16,185,129,0.2)]"
          style={{ 
            top: node.top, 
            left: node.left, 
            right: node.right,
          }}
          initial={{ opacity: 0, scale: 0 }}
          animate={{ 
            opacity: 1,
            scale: 1,
            y: [0, -25, 0],
            rotateX: [0, 15, -15, 0],
            rotateY: [0, -15, 15, 0],
            boxShadow: [
              "0 0 20px -5px rgba(16,185,129,0.2)",
              "0 0 40px 5px rgba(16,185,129,0.3)",
              "0 0 20px -5px rgba(16,185,129,0.2)"
            ]
          }}
          transition={{
            y: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: node.delay },
            rotateX: { duration: 10, repeat: Infinity, ease: "easeInOut", delay: node.delay },
            rotateY: { duration: 12, repeat: Infinity, ease: "easeInOut", delay: node.delay },
            boxShadow: { duration: 8, repeat: Infinity, ease: "easeInOut", delay: node.delay },
            opacity: { duration: 1, delay: 0.5 + node.delay * 0.2 },
            scale: { duration: 1, delay: 0.5 + node.delay * 0.2, type: "spring" }
          }}
        >
          {node.icon}
        </motion.div>
      ))}

      <motion.div 
        style={{ opacity }}
        variants={containerVariants}
        initial="hidden"
        animate="visible"
        className="max-w-4xl w-full text-center z-10 relative mt-[-5vh]"
      >
        <motion.div variants={itemVariants}>
          <motion.span 
            className="inline-block px-5 py-2 mb-8 text-[11px] font-bold tracking-[0.2em] text-accent uppercase bg-[#022c22]/60 border border-accent/30 rounded-full backdrop-blur-md shadow-[0_0_15px_rgba(16,185,129,0.2)]"
          >
            Computer Science Engineer
          </motion.span>
        </motion.div>
        
        <motion.h1 
          variants={itemVariants}
          className="text-5xl md:text-7xl lg:text-8xl font-bold tracking-tight mb-5 leading-tight flex justify-center flex-wrap gap-x-4 text-[#fdfdfd]"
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
                className={`inline-block ${word === "B" ? "text-accent italic drop-shadow-[0_0_30px_rgba(16,185,129,0.7)]" : ""}`}
              >
                {word}
              </motion.span>
            </span>
          ))}
        </motion.h1>

        <motion.p 
          variants={itemVariants}
          className="text-sm md:text-lg text-[#a3a3a3] max-w-2xl mx-auto mb-10 leading-relaxed font-medium"
        >
          <span className="text-[#e5e5e5] font-semibold">App Developer & Full-Stack Developer</span> — building modern web apps, mobile applications, and AI-powered solutions that create real-world impact.
        </motion.p>

        <motion.div
          variants={itemVariants}
          className="flex flex-wrap justify-center gap-6"
        >
          <motion.a
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            href="#projects"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("projects");
              if (el) {
                if ((window as any).lenis) {
                  (window as any).lenis.scrollTo(el, { offset: -80 });
                } else {
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }
            }}
            className="px-6 py-3 bg-[#86efac] dark:bg-[#f5f5f4] text-[#022c22] dark:text-[#0a0a0a] rounded-full font-bold flex items-center gap-2 hover:bg-[#6ee7b7] dark:hover:bg-white transition-all duration-300 shadow-[0_0_20px_rgba(16,185,129,0.3)] dark:shadow-[0_0_20px_rgba(255,255,255,0.3)] hover:shadow-[0_0_35px_rgba(16,185,129,0.6)] dark:hover:shadow-[0_0_35px_rgba(255,255,255,0.5)] text-sm md:text-base cursor-pointer"
          >
            View Projects <ArrowRight size={18} />
          </motion.a>
          <motion.a
            whileHover={{ scale: 1.05, backgroundColor: "rgba(16,185,129,0.1)", borderColor: "rgba(16,185,129,0.3)" }}
            whileTap={{ scale: 0.95 }}
            href="#contact"
            onClick={(e) => {
              e.preventDefault();
              const el = document.getElementById("contact");
              if (el) {
                if ((window as any).lenis) {
                  (window as any).lenis.scrollTo(el, { offset: -80 });
                } else {
                  el.scrollIntoView({ behavior: "smooth" });
                }
              }
            }}
            className="px-6 py-3 border border-white/20 text-[#f5f5f4] bg-[#0a0a0a]/50 backdrop-blur-md rounded-full font-medium flex items-center gap-2 transition-all duration-300 text-sm md:text-base cursor-pointer hover:border-accent/40"
          >
            Get in Touch <Mail size={18} />
          </motion.a>
        </motion.div>

        <motion.div
          variants={itemVariants}
          className="mt-14 flex justify-center gap-5 z-20 relative"
        >
          {[
            { icon: <Github size={18} strokeWidth={1.5} />, href: "https://github.com/gowtham2005balu" },
            { icon: <Linkedin size={18} strokeWidth={1.5} />, href: "https://www.linkedin.com/in/gowthamb2005" },
            { icon: <Mail size={18} strokeWidth={1.5} />, href: "mailto:gowthambalu2005@gmail.com" }
          ].map((social, i) => (
            <motion.a
              key={i}
              whileHover={{ scale: 1.05, y: -3, borderColor: "rgba(16,185,129,0.4)", boxShadow: "0 0 15px rgba(16,185,129,0.2)", color: "#10b981" }}
              whileTap={{ scale: 0.95 }}
              href={social.href}
              target="_blank"
              rel="noreferrer"
              className="p-3.5 border border-white/10 bg-[#0a0a0a]/60 backdrop-blur-md rounded-[1rem] text-[#a3a3a3] transition-all duration-300 flex items-center justify-center"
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
        className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-3 text-[#a3a3a3]"
      >
        <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Scroll</span>
        <div className="w-[1px] h-[50px] bg-white/20 relative overflow-hidden">
          <motion.div 
            animate={{ top: ["-100%", "100%"] }}
            transition={{ repeat: Infinity, duration: 1.5, ease: "linear" }}
            className="absolute top-0 left-0 w-full h-1/2 bg-accent shadow-[0_0_10px_rgba(16,185,129,1)]"
          />
        </div>
      </motion.div>

    </section>
  );
}
