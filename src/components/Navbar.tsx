import { motion, useScroll, useSpring } from "motion/react";
import { Menu, X, Github, Linkedin, Mail, Sun, Moon, ArrowLeft } from "lucide-react";
import { useState, useEffect } from "react";
import { Link, useLocation, useNavigate } from "react-router-dom";
import Magnetic from "./Magnetic";

const navLinks = [
  { name: "About", href: "/#about" },
  { name: "Skills", href: "/#skills" },
  { name: "Experience", href: "/#experience" },
  { name: "Projects", href: "/#projects" },
  { name: "Contact", href: "/#contact" },
];

interface NavbarProps {
  isDarkMode: boolean;
  toggleTheme: () => void;
  scaleX: any;
}

export default function Navbar({ isDarkMode, toggleTheme, scaleX }: NavbarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const isProjectPage = location.pathname.startsWith('/project/') || location.pathname.startsWith('/experience/');

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 50);
    };
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  return (
    <nav className={`fixed top-0 left-0 w-full z-50 transition-all duration-500 ${
      scrolled 
        ? 'py-3 bg-secondary/80 backdrop-blur-xl border-b border-primary/5 shadow-sm' 
        : 'py-6 bg-transparent'
    }`}>
      <motion.div
        initial={{ y: -100 }}
        animate={{ y: 0 }}
        transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
        className="w-full px-6 md:px-12 flex justify-between items-center"
      >
        <div className="flex items-center gap-8">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="text-xl font-bold tracking-tighter flex items-center overflow-visible"
          >
            <Link to="/" className="flex items-center">
              GOWTHAM
            </Link>
          </motion.div>

          {isProjectPage && (
            <motion.button
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              onClick={() => navigate('/')}
              className="hidden md:flex items-center gap-2 text-xs font-bold text-accent hover:text-accent/80 transition-colors group border-l border-primary/10 pl-8 ml-4"
            >
              <ArrowLeft size={14} className="group-hover:-translate-x-1 transition-transform" />
              BACK TO PROJECTS
            </motion.button>
          )}
        </div>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-8">
          {navLinks.map((link, i) => (
            <motion.div
              key={link.name}
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: i * 0.1 }}
            >
              <Magnetic strength={0.3}>
                <Link
                  to={link.href}
                  className={`text-[10px] font-bold tracking-[0.3em] uppercase hover:text-accent transition-colors block px-4 py-2 ${
                    isDarkMode ? 'text-primary/80' : 'text-primary'
                  }`}
                >
                  {link.name}
                </Link>
              </Magnetic>
            </motion.div>
          ))}
          <div className={`flex items-center gap-1 ml-4 border-l pl-4 ${isDarkMode ? 'border-primary/10' : 'border-primary/20'}`}>
            <Magnetic strength={0.5}>
              <button
                onClick={toggleTheme}
                className={`p-3 rounded-2xl transition-colors hover:text-accent ${isDarkMode ? 'text-primary/80' : 'text-primary'}`}
                aria-label="Toggle Theme"
              >
                {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
              </button>
            </Magnetic>
            <Magnetic strength={0.5}>
              <a href="https://github.com/gowtham2005balu" target="_blank" rel="noreferrer" className={`p-3 rounded-2xl transition-colors hover:text-accent ${isDarkMode ? 'text-primary/80' : 'text-primary'}`}>
                <Github size={18} />
              </a>
            </Magnetic>
            <Magnetic strength={0.5}>
              <a href="https://www.linkedin.com/in/gowthamb2005" target="_blank" rel="noreferrer" className={`p-3 rounded-2xl transition-colors hover:text-accent ${isDarkMode ? 'text-primary/80' : 'text-primary'}`}>
                <Linkedin size={18} />
              </a>
            </Magnetic>
          </div>
        </div>

        {/* Mobile Menu Toggle */}
        <div className="flex items-center gap-4 md:hidden">
          <button
            onClick={toggleTheme}
            className={`p-2 rounded-full transition-colors ${isDarkMode ? 'hover:bg-primary/5 text-primary/60' : 'hover:bg-primary/10 text-primary'}`}
          >
            {isDarkMode ? <Sun size={18} /> : <Moon size={18} />}
          </button>
          <button onClick={() => setIsOpen(!isOpen)}>
            {isOpen ? <X /> : <Menu />}
          </button>
        </div>
      </motion.div>

      {/* Mobile Nav */}
      {isOpen && (
        <motion.div
          initial={{ opacity: 0, height: 0 }}
          animate={{ opacity: 1, height: "auto" }}
          className={`md:hidden border-t ${isDarkMode ? 'glass border-primary/5' : 'bg-secondary text-primary border-primary/10'}`}
        >
          <div className="flex flex-col p-6 gap-4">
            {isProjectPage && (
              <Link
                to="/"
                onClick={() => setIsOpen(false)}
                className="text-lg font-bold text-accent flex items-center gap-2 mb-2"
              >
                <ArrowLeft size={18} /> BACK TO PROJECTS
              </Link>
            )}
            {navLinks.map((link) => (
              <Link
                key={link.name}
                to={link.href}
                onClick={() => setIsOpen(false)}
                className="text-lg font-medium hover:text-accent"
              >
                {link.name}
              </Link>
            ))}
            <div className={`flex gap-6 pt-4 border-t ${isDarkMode ? 'border-primary/5' : 'border-primary/10'}`}>
              <a href="https://github.com/gowtham2005balu" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors text-primary"><Github /></a>
              <a href="https://www.linkedin.com/in/gowthamb2005" target="_blank" rel="noreferrer" className="hover:text-accent transition-colors text-primary"><Linkedin /></a>
              <a href="mailto:gowthambalu2005@gmail.com" className="hover:text-accent transition-colors text-primary"><Mail /></a>
            </div>
          </div>
        </motion.div>
      )}

      {/* Progress Bar at the bottom of Navbar */}
      <motion.div
        className="absolute bottom-0 left-0 right-0 h-1 bg-accent origin-left z-[60]"
        style={{ scaleX }}
      />
    </nav>
  );
}
