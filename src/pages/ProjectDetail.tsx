import { useParams, Link, useNavigate } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, Zap, Brain, Globe, Github, ExternalLink } from "lucide-react";
import { projects } from "../constants";
import { useEffect } from "react";

export default function ProjectDetail() {
  const { id } = useParams();
  const navigate = useNavigate();
  const project = projects.find((p) => p.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!project) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-secondary text-primary p-4">
        <h1 className="text-4xl font-bold mb-4">Project Not Found</h1>
        <Link to="/" className="text-accent hover:underline flex items-center gap-2">
          <ArrowLeft size={20} /> Back to Home
        </Link>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      className="min-h-screen bg-secondary text-primary selection:bg-accent/30 dark:bg-[#0a0a0a] dark:text-white"
    >
      {/* Hero Section */}
      <section className="relative pt-40 pb-24 px-6 overflow-hidden">
        {/* Background Accents */}
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 translate-x-1/4 -z-10" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
            className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-end"
          >
            <div className="lg:col-span-8">
              <motion.div
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.3 }}
                className="flex items-center gap-4 mb-6"
              >
                <span className="text-accent font-bold tracking-[0.2em] uppercase text-sm">
                  {project.subtitle}
                </span>
                <div className="h-px w-12 bg-accent/30" />
              </motion.div>
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-8 leading-[0.95] text-balance">
                {project.title}
              </h1>
              <div className="flex flex-wrap gap-3">
                {project.tech.map((t, i) => (
                  <span key={i} className="px-5 py-2.5 bg-primary/5 backdrop-blur-sm rounded-full text-xs font-bold border border-primary/10 uppercase tracking-wider">
                    {t}
                  </span>
                ))}
              </div>
            </div>
            <div className="lg:col-span-4 flex lg:justify-end gap-4">
              <a href="#" className="group flex items-center gap-3 px-8 py-4 bg-accent text-white rounded-2xl font-bold hover:shadow-2xl hover:shadow-accent/30 transition-all active:scale-95">
                <ExternalLink size={20} className="group-hover:rotate-12 transition-transform" /> Live Demo
              </a>
              <a href="#" className="group flex items-center gap-3 px-8 py-4 bg-primary/5 backdrop-blur-md rounded-2xl font-bold hover:bg-primary/10 transition-all border border-primary/10 active:scale-95">
                <Github size={20} className="group-hover:scale-110 transition-transform" /> Code
              </a>
            </div>
          </motion.div>
        </div>
      </section>

      {/* Project Stats Bar */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 p-10 bg-primary/5 backdrop-blur-xl rounded-[3rem] border border-primary/10"
          >
            {[
              { label: "Category", value: project.subtitle.split(' ')[0] },
              { label: "Year", value: "2024" },
              { label: "Role", value: "Lead Developer" },
              { label: "Status", value: "Completed" }
            ].map((stat, i) => (
              <div key={i} className="space-y-1">
                <p className="text-[10px] uppercase tracking-widest font-bold text-black/60 dark:text-white/60">{stat.label}</p>
                <p className="text-lg font-bold text-black dark:text-white">{stat.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* Main Feature Image */}
      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 1, delay: 0.4 }}
            className="relative rounded-[4rem] overflow-hidden shadow-[0_40px_100px_-20px_rgba(0,0,0,0.3)] border border-primary/10 aspect-[21/9]"
          >
            <img 
              src={project.image} 
              alt={project.title} 
              className="w-full h-full object-cover scale-105 hover:scale-100 transition-transform duration-[2s]"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-secondary/40 to-transparent pointer-events-none" />
          </motion.div>
        </div>
      </section>

      {/* Content Grid */}
      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          {/* Main Content (Scrolls) */}
          <div className="lg:col-span-7 space-y-32">
            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              className="group"
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                  <Globe size={24} />
                </div>
                <h2 className="text-xl font-bold tracking-tight">Project Overview</h2>
              </div>
              <p className="text-lg text-primary/70 dark:text-white/70 leading-relaxed font-light text-balance">
                {project.overview}
              </p>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-10">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                  <CheckCircle2 size={24} />
                </div>
                <h2 className="text-xl font-bold tracking-tight">Key Highlights</h2>
              </div>
              <div className="grid grid-cols-1 gap-6">
                {project.highlights.map((item, i) => (
                  <motion.div 
                    key={i} 
                    initial={{ opacity: 0, x: -20 }}
                    whileInView={{ opacity: 1, x: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: i * 0.1 }}
                    className="flex items-center gap-6 p-8 bg-primary/5 backdrop-blur-sm rounded-[2.5rem] border border-primary/5 hover:border-accent/20 transition-colors group"
                  >
                    <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-all">
                      <CheckCircle2 size={20} />
                    </div>
                    <span className="text-base font-medium text-primary/80 dark:text-white/80">{item}</span>
                  </motion.div>
                ))}
              </div>
            </motion.div>

            <motion.div
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
            >
              <div className="flex items-center gap-4 mb-8">
                <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                  <Brain size={24} />
                </div>
                <h2 className="text-xl font-bold tracking-tight">Technical Approach</h2>
              </div>
              <div className="p-10 bg-primary/5 rounded-[3rem] border border-primary/5 relative overflow-hidden">
                <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
                <p className="text-base text-primary/60 dark:text-white/60 leading-relaxed relative z-10">
                  {project.technicalApproach}
                </p>
              </div>
            </motion.div>
          </div>

          {/* Sidebar (Sticky) */}
          <div className="lg:col-span-5">
            <div className="sticky top-32 space-y-12">
              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-10 bg-[#0a0a0a] text-white backdrop-blur-xl rounded-[3rem] border border-white/10 shadow-2xl"
              >
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                    <Zap size={24} />
                  </div>
                  <h2 className="text-xl font-bold tracking-tight">Core Features</h2>
                </div>
                <ul className="space-y-6">
                  {project.additionalFeatures.map((feature, i) => (
                    <li key={i} className="flex items-start gap-4 text-white/70">
                      <div className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                      <span className="text-sm font-medium leading-tight">{feature}</span>
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, scale: 0.95 }}
                whileInView={{ opacity: 1, scale: 1 }}
                viewport={{ once: true }}
                className="p-10 bg-accent text-white rounded-[3rem] shadow-2xl shadow-accent/30 relative overflow-hidden group"
              >
                <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                <div className="flex items-center gap-4 mb-8 relative z-10">
                  <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                    <Globe size={24} />
                  </div>
                  <h2 className="text-xl font-bold tracking-tight">Applications</h2>
                </div>
                <ul className="space-y-4 relative z-10">
                  {project.applications.map((app, i) => (
                    <li key={i} className="flex items-center gap-4 text-sm font-semibold">
                      <div className="w-2 h-2 rounded-full bg-white shrink-0" />
                      {app}
                    </li>
                  ))}
                </ul>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: 20 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="rounded-[3rem] overflow-hidden border border-primary/10 aspect-square shadow-2xl group"
              >
                <img 
                  src={project.detailImage} 
                  alt="Detail" 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-1000"
                  referrerPolicy="no-referrer"
                />
              </motion.div>
            </div>
          </div>
        </div>
      </section>

      {/* Gallery Section */}
      {project.gallery && project.gallery.length > 0 && (
        <section className="py-32 px-6 bg-primary/5 border-y border-primary/5">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-end justify-between gap-8 mb-20">
              <div>
                <div className="flex items-center gap-4 mb-6">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                    <Globe size={24} />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">Visual Gallery</h2>
                </div>
                <p className="text-lg text-primary/50 dark:text-white/50 max-w-xl">
                  A collection of visual assets and interface previews from the project development phase.
                </p>
              </div>
              <div className="h-px flex-grow bg-primary/10 hidden md:block mx-12 mb-6" />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-10">
              {project.gallery.map((img, i) => (
                <motion.div
                  key={i}
                  initial={{ opacity: 0, y: 40 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true }}
                  transition={{ delay: i * 0.1, duration: 0.8 }}
                  className={`rounded-[3rem] overflow-hidden border border-primary/10 group cursor-pointer shadow-xl hover:shadow-2xl transition-all duration-500 ${
                    i === 0 ? "md:col-span-2 lg:col-span-2 aspect-[21/9]" : "aspect-square"
                  }`}
                >
                  <img 
                    src={img} 
                    alt={`Gallery ${i}`} 
                    className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                    referrerPolicy="no-referrer"
                  />
                </motion.div>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* Footer Navigation */}
      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
            <h3 className="text-2xl md:text-4xl font-bold tracking-tighter mb-12">Interested in this project?</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <Link 
                to="/" 
                className="group inline-flex items-center gap-3 px-12 py-6 bg-primary text-secondary rounded-full font-bold hover:scale-105 transition-all shadow-2xl shadow-primary/20 active:scale-95"
              >
                <ArrowLeft size={24} className="group-hover:-translate-x-2 transition-transform" /> Back to Portfolio
              </Link>
              <a 
                href="mailto:gowthambalu2005@gmail.com"
                className="inline-flex items-center gap-3 px-12 py-6 border-2 border-primary/10 rounded-full font-bold hover:bg-primary/5 transition-all active:scale-95"
              >
                Let's Discuss <ExternalLink size={24} />
              </a>
            </div>
          </motion.div>
        </div>
      </section>
    </motion.div>
  );
}
