import { motion } from "motion/react";
import { Github, Linkedin, Mail, ArrowUp } from "lucide-react";

export default function Footer() {
  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="py-12 px-6 md:px-12 lg:px-24 bg-[#0a0a0a] text-white border-t border-white/10">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row justify-between items-center gap-8">
        <div className="flex flex-col items-center md:items-start gap-4">
          <div className="text-2xl font-bold tracking-tighter">
            GOWTHAM<span className="text-accent">.B</span>
          </div>
          <p className="text-white/40 text-sm font-medium">
            © {new Date().getFullYear()} Gowtham B. All rights reserved.
          </p>
        </div>

        <div className="flex items-center gap-8">
          <a href="https://github.com/gowtham2005balu" target="_blank" rel="noreferrer" className="text-white/70 hover:text-accent transition-colors"><Github size={20} /></a>
          <a href="https://www.linkedin.com/in/gowthamb2005" target="_blank" rel="noreferrer" className="text-white/70 hover:text-accent transition-colors"><Linkedin size={20} /></a>
          <a href="mailto:gowthambalu2005@gmail.com" className="text-white/70 hover:text-accent transition-colors"><Mail size={20} /></a>
        </div>

        <button 
          onClick={scrollToTop}
          className="w-12 h-12 rounded-full border border-white/10 flex items-center justify-center hover:bg-accent hover:text-black hover:border-accent transition-all group cursor-pointer"
        >
          <ArrowUp size={20} className="group-hover:-translate-y-1 transition-transform" />
        </button>
      </div>
    </footer>
  );
}
