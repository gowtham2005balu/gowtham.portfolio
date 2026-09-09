import { motion, AnimatePresence } from "motion/react";
import { Mail, Phone, MapPin, CheckCircle } from "lucide-react";
import React, { useState } from "react";

const WhatsAppIcon = ({ size = 20, className = "" }: { size?: number; className?: string }) => (
  <svg 
    width={size} 
    height={size} 
    viewBox="0 0 24 24" 
    fill="currentColor" 
    className={className}
  >
    <path d="M17.472 14.382c-.301-.15-1.782-.879-2.058-.98-.276-.1-.476-.15-.677.15-.2.301-.777.98-.953 1.18-.176.2-.351.226-.652.075-.301-.15-1.272-.469-2.423-1.496-.895-.798-1.5-1.785-1.676-2.086-.176-.301-.019-.464.132-.614.136-.135.301-.351.452-.527.15-.176.2-.301.301-.502.101-.2.05-.376-.025-.527-.075-.15-.677-1.633-.928-2.235-.245-.587-.494-.507-.677-.517-.176-.01-.376-.01-.577-.01-.2 0-.527.075-.803.376-.276.301-1.054 1.03-1.054 2.513 0 1.482 1.079 2.913 1.229 3.114.15.2 2.124 3.243 5.145 4.548.719.311 1.28.497 1.718.636.722.23 1.379.198 1.899.12.579-.087 1.782-.728 2.033-1.431.251-.703.251-1.305.176-1.431-.075-.126-.276-.201-.577-.351z"/>
    <path d="M12 2C6.477 2 2 6.477 2 12c0 1.891.526 3.662 1.442 5.178L2.05 21.95a.75.75 0 00.925.925l4.772-1.392A9.957 9.957 0 0012 22c5.523 0 10-4.477 10-10S17.523 2 12 2zm0 18.5a8.47 8.47 0 01-4.372-1.214.75.75 0 00-.58-.073l-3.568 1.04 1.04-3.568a.75.75 0 00-.073-.58A8.47 8.47 0 013.5 12c0-4.687 3.813-8.5 8.5-8.5s8.5 3.813 8.5 8.5-3.813 8.5-8.5 8.5z"/>
  </svg>
);

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    subject: "",
    message: ""
  });
  const [notification, setNotification] = useState({ show: false, message: "", type: "success" as "success" | "error" });

  const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const buildFormattedMessage = () => {
    return (
      `👋 *New Inquiry from Portfolio*\n\n` +
      `👤 *Name:* ${formData.name.trim()}\n` +
      `📧 *Email:* ${formData.email.trim()}\n` +
      `📌 *Subject:* ${formData.subject.trim() || 'Portfolio Contact'}\n\n` +
      `💬 *Message:*\n${formData.message.trim()}`
    );
  };

  const sendViaWhatsApp = () => {
    if (!formData.name.trim() || !formData.email.trim() || !formData.message.trim()) {
      setNotification({ show: true, message: "Please fill in Name, Email, and Message!", type: "error" });
      setTimeout(() => setNotification({ show: false, message: "", type: "error" }), 4000);
      return;
    }

    const text = buildFormattedMessage();
    const whatsappUrl = `https://wa.me/919025835854?text=${encodeURIComponent(text)}`;
    window.open(whatsappUrl, "_blank");

    // Optional background sync to server API
    fetch("/api/contact", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(formData),
    }).catch(() => {});

    setNotification({ show: true, message: "Opening WhatsApp with your message! 🚀", type: "success" });
    setFormData({ name: "", email: "", subject: "", message: "" });
    setTimeout(() => setNotification({ show: false, message: "", type: "success" }), 5000);
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    sendViaWhatsApp();
  };

  return (
    <section id="contact" className="section-padding bg-[#0a0a0a] text-white relative">
      {/* Notification Toast */}
      <AnimatePresence>
        {notification.show && (
          <motion.div
            initial={{ opacity: 0, y: -100, x: "-50%" }}
            animate={{ opacity: 1, y: 30, x: "-50%" }}
            exit={{ opacity: 0, y: -100, x: "-50%" }}
            className={`fixed top-0 left-1/2 z-[9999] min-w-[320px] max-w-[90vw] px-8 py-5 rounded-3xl flex items-center gap-4 shadow-2xl border backdrop-blur-2xl bg-[#111]/90 ${
              notification.type === 'success' ? 'border-accent/40 shadow-accent/20' : 'border-red-500/40 shadow-red-500/20'
            }`}
          >
            <div className={`w-12 h-12 rounded-2xl flex items-center justify-center text-white shadow-lg shrink-0 ${
              notification.type === 'success' ? 'bg-accent text-black shadow-accent/30' : 'bg-red-500 text-white shadow-red-500/30'
            }`}>
              {notification.type === 'success' ? <CheckCircle size={24} /> : <Mail size={24} />}
            </div>
            <div className="flex flex-col overflow-hidden">
              <p className="font-bold text-white text-base tracking-tight truncate">{notification.message}</p>
              <p className="text-xs text-white/50 font-medium">
                {notification.type === 'success' ? 'Direct WhatsApp communication activated.' : 'Please check your inputs and try again.'}
              </p>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-16 lg:gap-20">
          {/* Left Column: Contact Channels */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
          >
            <h2 className="text-4xl md:text-6xl font-bold tracking-tighter mb-8 leading-tight">
              LET'S <span className="text-accent italic pr-2">CONNECT</span>
            </h2>
            <p className="text-white/60 text-lg md:text-xl mb-12 max-w-md leading-relaxed font-light">
              I'm always open to discussing new projects, mobile/web development opportunities, or innovative ideas.
            </p>
            
            <div className="space-y-6">
              {/* WhatsApp Item */}
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:bg-[#25D366] group-hover:text-white transition-all duration-300">
                  <WhatsAppIcon size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">WhatsApp</p>
                  <a 
                    href="https://wa.me/919025835854" 
                    target="_blank" 
                    rel="noopener noreferrer" 
                    className="text-lg font-bold text-white hover:text-accent transition-colors"
                  >
                    +91 9025835854
                  </a>
                </div>
              </div>

              {/* Email Item */}
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:bg-accent group-hover:text-black transition-all duration-300">
                  <Mail size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Email Me</p>
                  <a 
                    href="mailto:gowthambalu2005@gmail.com" 
                    className="text-lg font-bold text-white hover:text-accent transition-colors"
                  >
                    gowthambalu2005@gmail.com
                  </a>
                </div>
              </div>

              {/* Phone Item */}
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:bg-accent group-hover:text-black transition-all duration-300">
                  <Phone size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Call Me</p>
                  <a 
                    href="tel:+919025835854" 
                    className="text-lg font-bold text-white hover:text-accent transition-colors"
                  >
                    +91 9025835854
                  </a>
                </div>
              </div>

              {/* Location Item */}
              <div className="flex items-center gap-6 group">
                <div className="w-14 h-14 rounded-2xl bg-white/5 flex items-center justify-center text-white/40 group-hover:bg-accent group-hover:text-black transition-all duration-300">
                  <MapPin size={24} />
                </div>
                <div>
                  <p className="text-xs font-bold text-white/40 uppercase tracking-widest mb-1">Location</p>
                  <p className="text-lg font-bold text-white">Chennai, India</p>
                </div>
              </div>

              {/* Quick WhatsApp Connect Button */}
              <div className="pt-4">
                <button 
                  onClick={() => {
                    const text = "Hi Gowtham, I visited your portfolio and would like to connect!";
                    window.open(`https://wa.me/919025835854?text=${encodeURIComponent(text)}`, "_blank");
                    setNotification({ show: true, message: "Opening WhatsApp Quick Connect! 🚀", type: "success" });
                    setTimeout(() => setNotification({ show: false, message: "", type: "success" }), 5000);
                  }}
                  className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-5 bg-accent text-black rounded-2xl font-bold hover:scale-105 transition-all shadow-xl hover:shadow-accent/30 cursor-pointer"
                >
                  <WhatsAppIcon size={20} /> Quick Connect on WhatsApp
                </button>
                <p className="text-[11px] text-white/40 mt-3 uppercase tracking-widest font-bold">
                  Direct message to WhatsApp (+91 9025835854)
                </p>
              </div>
            </div>
          </motion.div>

          {/* Right Column: Contact Form */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6 }}
            className="p-8 sm:p-10 bg-white/5 backdrop-blur-xl rounded-[3rem] border border-white/10 shadow-2xl"
          >
            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/70 uppercase tracking-widest">Name</label>
                  <input 
                    type="text" 
                    name="name"
                    required
                    value={formData.name}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-accent transition-colors text-white placeholder:text-white/30 text-sm" 
                    placeholder="Your Name" 
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-xs font-bold text-white/70 uppercase tracking-widest">Email</label>
                  <input 
                    type="email" 
                    name="email"
                    required
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-accent transition-colors text-white placeholder:text-white/30 text-sm" 
                    placeholder="Your Email" 
                  />
                </div>
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/70 uppercase tracking-widest">Subject</label>
                <input 
                  type="text" 
                  name="subject"
                  required
                  value={formData.subject}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-accent transition-colors text-white placeholder:text-white/30 text-sm" 
                  placeholder="Subject" 
                />
              </div>

              <div className="space-y-2">
                <label className="text-xs font-bold text-white/70 uppercase tracking-widest">Message</label>
                <textarea 
                  name="message"
                  required
                  rows={4} 
                  value={formData.message}
                  onChange={handleChange}
                  className="w-full bg-white/5 border border-white/10 rounded-2xl p-4 focus:outline-none focus:border-accent transition-colors resize-none text-white placeholder:text-white/30 text-sm" 
                  placeholder="Your Message" 
                />
              </div>

              {/* Action Buttons */}
              <div className="flex flex-col gap-3 pt-2">
                {/* Primary: WhatsApp */}
                <button 
                  type="submit"
                  className="w-full py-5 bg-accent text-black rounded-2xl font-bold text-base flex items-center justify-center gap-3 hover:bg-accent/90 transition-all hover:scale-[1.02] shadow-xl shadow-accent/20 cursor-pointer"
                >
                  <WhatsAppIcon size={20} /> Send via WhatsApp
                </button>

                {/* Secondary: Email Client */}
                <a 
                  href={`mailto:gowthambalu2005@gmail.com?subject=${encodeURIComponent(formData.subject || 'Portfolio Inquiry')}&body=${encodeURIComponent(`Name: ${formData.name}\nEmail: ${formData.email}\n\nMessage:\n${formData.message}`)}`}
                  className="w-full py-4 bg-white/10 hover:bg-white/15 text-white rounded-2xl font-semibold text-xs sm:text-sm flex items-center justify-center gap-2.5 transition-all hover:scale-[1.02] border border-white/10 text-center cursor-pointer"
                >
                  <Mail size={18} /> Or Send via Email
                </a>
              </div>
              
              <p className="text-[11px] text-center text-white/40 uppercase tracking-widest font-bold pt-2">
                Direct Contact: +91 9025835854
              </p>
            </form>
          </motion.div>
        </div>
      </div>
    </section>
  );
}
