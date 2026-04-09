import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, Send, CheckCircle, MessageSquare } from "lucide-react";
import React, { useState } from "react";

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [notification, setNotification] = useState({ show: false, message: "", type: "success" as "success" | "error" });

  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isFastSubmitting, setIsFastSubmitting] = useState(false);

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleFastSend = async () => {
    setIsFastSubmitting(true);
    
    // Prepare data: use form data if available, otherwise use defaults
    const fastData = {
      name: formData.name || "Quick Visitor",
      email: formData.email || "visitor@portfolio.com",
      subject: "Quick Connect Request",
      message: formData.message || "I'm interested in connecting! Please get back to me."
    };

    try {
      const response = await fetch("https://formsubmit.co/ajax/gowthambalu2005@gmail.com", {
        method: "POST",
        headers: { 
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: fastData.name,
          email: fastData.email,
          message: fastData.message,
          _subject: fastData.subject,
          _template: "table"
        }),
      });

      if (response.ok) {
        setNotification({ show: true, message: "Quick Message Sent! 🚀", type: "success" });
        setTimeout(() => setNotification({ show: false, message: "", type: "success" }), 5000);
      } else {
        setNotification({ show: true, message: "Please activate FormSubmit in your email first! 📧", type: "error" });
        setTimeout(() => setNotification({ show: false, message: "", type: "success" }), 5000);
      }
    } catch (error) {
      setNotification({ show: true, message: "Network Error! Please try again.", type: "error" });
      setTimeout(() => setNotification({ show: false, message: "", type: "success" }), 5000);
    } finally {
      setIsFastSubmitting(false);
    }
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    
    try {
      const response = await fetch("https://formsubmit.co/ajax/gowthambalu2005@gmail.com", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json"
        },
        body: JSON.stringify({
          name: formData.name,
          email: formData.email,
          message: formData.message,
          _subject: `Portfolio Contact: ${formData.subject || 'New Message'}`,
          _template: "box"
        }),
      });

      if (response.ok) {
        setNotification({ show: true, message: "Message Sent Successfully! 🚀", type: "success" });
        setFormData({ name: "", email: "", subject: "", message: "" });
        setTimeout(() => setNotification({ show: false, message: "", type: "success" }), 5000);
      } else {
        setNotification({ show: true, message: "Please activate FormSubmit in your email first! 📧", type: "error" });
        setTimeout(() => setNotification({ show: false, message: "", type: "error" }), 5000);
      }
    } catch (error) {
      console.error("Error submitting form:", error);
      setNotification({ show: true, message: "Network error! Please try again later.", type: "error" });
      setTimeout(() => setNotification({ show: false, message: "", type: "error" }), 5000);
    } finally {
      setIsSubmitting(false);
    }
  };

  return (
    <section id="contact" className="section-padding bg-secondary text-primary relative">
      {/* Notification */}
      <AnimatePresence>
        {notification.show && (
          <motion.div
            initial={{ opacity: 0, y: -100, x: "-50%" }}
            animate={{ opacity: 1, y: 30, x: "-50%" }}
            exit={{ opacity: 0, y: -100, x: "-50%" }}
            className={`fixed top-0 left-1/2 z-[9999] min-w-[320px] max-w-[90vw] glass px-8 py-5 rounded-3xl flex items-center gap-4 shadow-2xl border backdrop-blur-2xl ${
              notification.type === 'success' ? 'border-accent/30' : 'border-red-500/30'
            }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0 ${
              notification.type === 'success' ? 'bg-accent shadow-accent/20' : 'bg-red-500 shadow-red-500/20'
            }`}>
              {notification.type === 'success' ? <CheckCircle size={24} /> : <Mail size={24} />}
            </div>
            <div className="flex flex-col overflow-hidden">
              <p className="font-bold text-primary text-lg tracking-tight truncate">{notification.message}</p>
              {notification.type === 'error' && (
                <p className="text-xs text-primary/60 font-medium">
                  Please check your settings.
                </p>
              )}
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-20">
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
              LET'S <span className="text-accent italic pr-2">CONNECT</span>
            </h2>
            <p className="text-primary/70 dark:text-primary/40 text-xl mb-12 max-w-md leading-relaxed">
              I'm always open to discussing new projects, creative ideas or opportunities to be part of your visions.
            </p>
            
            <div className="space-y-8">
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary/40 group-hover:bg-accent group-hover:text-white transition-all">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-primary/20 uppercase tracking-widest mb-1">Email Me</p>
                  <a href="mailto:gowthambalu2005@gmail.com" className="text-lg font-bold hover:text-accent transition-colors">gowthambalu2005@gmail.com</a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary/40 group-hover:bg-accent group-hover:text-white transition-all">
                  <Send size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-primary/20 uppercase tracking-widest mb-1">Telegram</p>
                  <a href="https://t.me/gowthambalu" target="_blank" rel="noopener noreferrer" className="text-lg font-bold hover:text-accent transition-colors">@gowthambalu</a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary/40 group-hover:bg-accent group-hover:text-white transition-all">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-primary/20 uppercase tracking-widest mb-1">Call Me</p>
                  <a href="tel:+917200677267" className="text-lg font-bold hover:text-accent transition-colors">+91 7200677267</a>
                </div>
              </div>
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-primary/5 flex items-center justify-center text-primary/40 group-hover:bg-accent group-hover:text-white transition-all">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-primary/20 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-lg font-bold">Chennai, India</p>
                </div>
              </div>

              {/* Automated Quick Connect Button */}
              <div className="pt-6">
                <button 
                  onClick={handleFastSend}
                  disabled={isFastSubmitting}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-5 bg-accent text-white rounded-2xl font-bold hover:scale-105 transition-all shadow-xl hover:shadow-accent/20 disabled:opacity-50 disabled:cursor-not-allowed"
                >
                  <MessageSquare size={20} /> {isFastSubmitting ? "Sending..." : "Quick Connect Now"}
                </button>
                <p className="text-[10px] text-primary/30 mt-3 uppercase tracking-widest font-bold">Sends automated message to my Telegram & Gmail</p>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-10 bg-primary/5 rounded-[3rem] border border-primary/10"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-primary/70 dark:text-primary/40 uppercase tracking-widest">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-primary/5 border border-primary/10 rounded-2xl p-4 focus:outline-none focus:border-accent transition-colors text-primary placeholder:text-primary/20" 
                    placeholder="Your Name" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-primary/40 uppercase tracking-widest">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-primary/5 border border-primary/10 rounded-2xl p-4 focus:outline-none focus:border-accent transition-colors text-primary placeholder:text-primary/50 dark:placeholder:text-primary/20" 
                    placeholder="Your Email" 
                  />
                </div>
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-primary/40 uppercase tracking-widest">Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-primary/5 border border-primary/10 rounded-2xl p-4 focus:outline-none focus:border-accent transition-colors text-primary placeholder:text-primary/20" 
                  placeholder="Subject" 
                />
              </div>
              <div className="space-y-2">
                <label className="text-xs font-bold text-primary/40 uppercase tracking-widest">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={4} 
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-primary/5 border border-primary/10 rounded-2xl p-4 focus:outline-none focus:border-accent transition-colors resize-none text-primary placeholder:text-primary/50 dark:placeholder:text-primary/20" 
                  placeholder="Your Message" 
                />
              </div>
              <div className="flex flex-col gap-4">
                <button 
                  type="submit"
                  disabled={isSubmitting}
                  className="w-full py-5 bg-accent text-white rounded-2xl font-bold flex items-center justify-center gap-3 hover:bg-accent/90 transition-all hover:scale-[1.02] disabled:opacity-50 disabled:cursor-not-allowed shadow-xl shadow-accent/20"
                >
                  {isSubmitting ? "Sending..." : "Send Message"} <Send size={18} />
                </button>
              </div>
              
              <p className="text-[10px] text-center text-primary/30 uppercase tracking-widest font-bold mt-4">
                Direct Phone: +91 7200677267
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
