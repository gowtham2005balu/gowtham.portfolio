import { useParams, Link } from "react-router-dom";
import { motion } from "motion/react";
import { ArrowLeft, CheckCircle2, Zap, Brain, Briefcase, MapPin, Calendar, Star } from "lucide-react";
import { experiences } from "../constants";
import { useEffect } from "react";

export default function ExperienceDetail() {
  const { id } = useParams();
  const exp = experiences.find((e) => e.id === id);

  useEffect(() => {
    window.scrollTo(0, 0);
  }, []);

  if (!exp) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center bg-secondary text-primary p-4">
        <h1 className="text-4xl font-bold mb-4">Experience Not Found</h1>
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
      <section className="relative pt-40 pb-24 px-6 overflow-hidden">
        <div className="absolute top-0 right-0 w-1/2 h-full bg-accent/5 -skew-x-12 translate-x-1/4 -z-10" />
        <div className="absolute -top-24 -left-24 w-96 h-96 bg-accent/10 rounded-full blur-[120px] -z-10" />

        <div className="max-w-7xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.16, 1, 0.3, 1] }}
          >
             <div className="flex flex-col lg:flex-row gap-8 lg:items-end justify-between">
                <div>
                  <motion.div
                    initial={{ opacity: 0, x: -20 }}
                    animate={{ opacity: 1, x: 0 }}
                    transition={{ delay: 0.3 }}
                    className="flex items-center gap-4 mb-6"
                  >
                    <span className="text-accent font-bold tracking-[0.2em] uppercase text-sm">
                      {exp.company}
                    </span>
                    <div className="h-px w-12 bg-accent/30" />
                  </motion.div>
                  <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold tracking-tighter mb-8 leading-[0.95] text-balance">
                    {exp.role}
                  </h1>
                </div>
            </div>
            {exp.tech && (
              <div className="flex flex-wrap gap-3 mt-8">
                {exp.tech.map((t, i) => (
                  <span key={i} className="px-5 py-2.5 bg-primary/5 dark:bg-primary/10 backdrop-blur-sm rounded-full text-xs font-bold border border-primary/10 dark:border-primary/5 uppercase tracking-wider">
                    {t}
                  </span>
                ))}
              </div>
            )}
          </motion.div>
        </div>
      </section>

      <section className="px-6 pb-24">
        <div className="max-w-7xl mx-auto">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5 }}
            className="grid grid-cols-2 md:grid-cols-4 gap-8 p-10 bg-primary/5 dark:bg-[#111] backdrop-blur-xl rounded-[3rem] border border-primary/10 dark:border-primary/5"
          >
            {[
              { label: "Company", value: exp.company, icon: <Briefcase size={18} /> },
              { label: "Role", value: exp.role.split(',')[0], icon: <Star size={18} /> },
              { label: "Location", value: exp.location, icon: <MapPin size={18} /> },
              { label: "Period", value: exp.period, icon: <Calendar size={18} /> }
            ].map((stat, i) => (
              <div key={i} className="space-y-2">
                <p className="flex items-center gap-2 text-[10px] uppercase tracking-widest font-bold text-black/60 dark:text-white/60">
                  {stat.icon} {stat.label}
                </p>
                <p className="text-lg font-bold text-black dark:text-white">{stat.value}</p>
              </div>
            ))}
          </motion.div>
        </div>
      </section>

      <section className="pb-32 px-6">
        <div className="max-w-7xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-16 lg:gap-24">
          
          <div className="lg:col-span-7 space-y-24">
            {exp.overview && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                className="group"
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center group-hover:scale-110 transition-transform">
                    <Briefcase size={24} />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">Overview</h2>
                </div>
                <p className="text-lg text-primary/80 dark:text-white/80 leading-relaxed font-light text-balance">
                  {exp.overview}
                </p>
              </motion.div>
            )}

            {exp.detailedDescription && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-8">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                    <Brain size={24} />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">Detailed Description</h2>
                </div>
                <div className="p-10 bg-primary/5 dark:bg-[#111] rounded-[3rem] border border-primary/5 relative overflow-hidden text-lg text-primary/80 dark:text-white/80 leading-relaxed font-light text-balance">
                  <div className="absolute top-0 right-0 w-32 h-32 bg-accent/5 rounded-full blur-3xl" />
                   {exp.detailedDescription}
                </div>
              </motion.div>
            )}

            {exp.contributions && (
              <motion.div
                initial={{ opacity: 0, y: 30 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
              >
                <div className="flex items-center gap-4 mb-10">
                  <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                    <Zap size={24} />
                  </div>
                  <h2 className="text-2xl font-bold tracking-tight">Key Contributions</h2>
                </div>
                <div className="grid grid-cols-1 gap-6">
                  {exp.contributions.map((item, i) => (
                    <motion.div 
                      key={i} 
                      initial={{ opacity: 0, x: -20 }}
                      whileInView={{ opacity: 1, x: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: i * 0.1 }}
                      className="flex items-center gap-6 p-8 bg-primary/5 dark:bg-[#111] backdrop-blur-sm rounded-[2.5rem] border border-primary/5 hover:border-accent/20 transition-colors group"
                    >
                      <div className="w-12 h-12 rounded-full bg-accent/10 text-accent flex items-center justify-center shrink-0 group-hover:bg-accent group-hover:text-white transition-all">
                        <Zap size={20} />
                      </div>
                      <span className="text-base font-medium text-primary/80 dark:text-white/80">{item}</span>
                    </motion.div>
                  ))}
                </div>
              </motion.div>
            )}
          </div>

          <div className="lg:col-span-5">
            <div className="sticky top-32 space-y-12">
              {exp.responsibilities && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="p-10 bg-[#0a0a0a] text-white backdrop-blur-xl rounded-[3rem] border border-white/10 shadow-2xl"
                  >
                    <div className="flex items-center gap-4 mb-10">
                      <div className="w-12 h-12 rounded-2xl bg-accent/10 text-accent flex items-center justify-center">
                        <CheckCircle2 size={24} />
                      </div>
                      <h2 className="text-xl font-bold tracking-tight">Responsibilities</h2>
                    </div>
                    <ul className="space-y-6">
                      {exp.responsibilities.map((res, i) => (
                        <li key={i} className="flex items-start gap-4 text-white/80">
                          <div className="w-2 h-2 rounded-full bg-accent mt-1.5 shrink-0" />
                          <span className="text-sm font-medium leading-relaxed">{res}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
              )}

              {exp.skillsGained && (
                <motion.div
                  initial={{ opacity: 0, scale: 0.95 }}
                  whileInView={{ opacity: 1, scale: 1 }}
                  viewport={{ once: true }}
                  className="p-10 bg-accent text-white rounded-[3rem] shadow-2xl shadow-accent/30 relative overflow-hidden group"
                >
                  <div className="absolute -bottom-10 -right-10 w-40 h-40 bg-white/10 rounded-full blur-3xl group-hover:scale-150 transition-transform duration-1000" />
                  <div className="flex items-center gap-4 mb-8 relative z-10">
                    <div className="w-12 h-12 rounded-2xl bg-white/20 flex items-center justify-center">
                      <Star size={24} />
                    </div>
                    <h2 className="text-xl font-bold tracking-tight">Skills Gained</h2>
                  </div>
                  <ul className="space-y-4 relative z-10">
                    {exp.skillsGained.map((skill, i) => (
                      <li key={i} className="flex items-center gap-4 text-sm font-semibold">
                        <div className="w-2 h-2 rounded-full bg-white shrink-0" />
                        {skill}
                      </li>
                    ))}
                  </ul>
                </motion.div>
              )}
              
              {exp.achievements && (
                  <motion.div
                    initial={{ opacity: 0, scale: 0.95 }}
                    whileInView={{ opacity: 1, scale: 1 }}
                    viewport={{ once: true }}
                    className="p-10 bg-primary/5 dark:bg-[#111] backdrop-blur-xl rounded-[3rem] border border-primary/10 dark:border-primary/5 shadow-xl"
                  >
                     <div className="flex items-center gap-4 mb-8">
                       <h2 className="text-xl font-bold tracking-tight">Achievements</h2>
                     </div>
                     <ul className="space-y-4">
                      {exp.achievements.map((ach, i) => (
                        <li key={i} className="flex items-center gap-4 text-sm font-semibold text-primary/80 dark:text-white/80">
                          <CheckCircle2 size={16} className="text-accent shrink-0" />
                          {ach}
                        </li>
                      ))}
                    </ul>
                  </motion.div>
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="py-32 px-6">
        <div className="max-w-7xl mx-auto flex flex-col items-center">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="text-center"
          >
             <h3 className="text-2xl md:text-3xl font-bold tracking-tighter mb-12">Looking to explore more?</h3>
            <div className="flex flex-wrap justify-center gap-6">
              <Link 
                to="/" 
                className="group inline-flex items-center gap-3 px-12 py-6 bg-primary text-secondary rounded-full font-bold hover:scale-105 transition-all shadow-2xl shadow-primary/20 active:scale-95"
              >
                <ArrowLeft size={24} className="group-hover:-translate-x-2 transition-transform" /> Back to Portfolio
              </Link>
            </div>
          </motion.div>
        </div>
      </section>

    </motion.div>
  );
}
