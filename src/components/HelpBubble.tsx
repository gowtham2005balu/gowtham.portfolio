import { motion, AnimatePresence } from "motion/react";
import { MessageSquare, X, Send, Bot, User, Loader2 } from "lucide-react";
import React, { useState, useRef, useEffect } from "react";
import { projects, experiences } from "../constants";

const generateAIResponse = (query: string) => {
  const q = query.toLowerCase();

  // Dynamic Search in Projects
  const matchedProject = projects.find(p => 
    q.includes(p.title.toLowerCase().split(' ')[0]) || 
    q.includes(p.title.toLowerCase().split(' ').pop() || 'xyz123')
  );
  if (matchedProject) {
    return `Ah, **${matchedProject.title}**! ${matchedProject.description} It was built using ${matchedProject.tech.join(', ')}.`;
  }

  // Dynamic Search in Experiences
  const matchedExp = experiences.find(e => 
    q.includes(e.company.toLowerCase().split(' ')[0]) || 
    q.includes(e.role.toLowerCase().split(' ')[0])
  );
  if (matchedExp) {
    return `During my time at **${matchedExp.company}** as a ${matchedExp.role}, ${matchedExp.overview}`;
  }

  if (q.includes("project") || q.includes("portfolio") || q.includes("work")) {
    return `I have built several awesome applications! Some highlights include:\n` + 
           projects.map(p => `• **${p.title}**: ${p.subtitle}`).join('\n') + 
           `\nWould you like to know more about a specific one?`;
  }
  
  if (q.includes("skill") || q.includes("tech") || q.includes("stack") || q.includes("framework")) {
    const allTech = new Set(projects.flatMap(p => p.tech));
    return `My technical stack is quite broad! Some key technologies I work with include: ${Array.from(allTech).join(', ')}, alongside full-stack tools like React and Node.js.`;
  }
  
  if (q.includes("experience") || q.includes("job") || q.includes("employ")) {
    return `I have great professional experience! Notably:\n` + 
           experiences.map(e => `• **${e.role}** at ${e.company} (${e.period})`).join('\n');
  }
  
  if (q.includes("education") || q.includes("cgpa") || q.includes("college")) {
    return `I am currently pursuing a B.E in CSE at St. Josephs Institute of Technology (2022-2026), maintaining an excellent GPA of 8.09! 🎓`;
  }
  
  if (q.includes("contact") || q.includes("email") || q.includes("hire") || q.includes("reach")) {
    return `I am always open to new opportunities! You can reach me at:\n📧 gowthambalu2005@gmail.com\n📱 +91 7200677267\n✈️ Telegram: @gowthambalu`;
  }
  
  if (q === "hi" || q === "hello" || q.includes("hey")) {
    return "Hello there! 👋 I am Gowtham's Portfolio AI. I can tell you all about his Projects, Tech Stack, Experience, or how to Contact him! What are you curious about?";
  }

  return "That's an interesting question! I am best equipped to discuss Gowtham's professional profile—try asking me specifically about his **Projects**, **Skills**, **Experience**, or **Education**!";
};

export default function HelpBubble() {
  const [isOpen, setIsOpen] = useState(false);
  const [showTooltip, setShowTooltip] = useState(false);
  const [messages, setMessages] = useState([
    { role: "ai", text: "Hi! I'm Gowtham's advanced AI Assistant. Think of me like a personalized ChatGPT! Ask me anything about his resume, skills, or projects!" }
  ]);
  const [input, setInput] = useState("");
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: "smooth" });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages, isTyping]);

  useEffect(() => {
    const interval = setInterval(() => {
      setShowTooltip(true);
      setTimeout(() => setShowTooltip(false), 2500);
    }, 5000);
    return () => clearInterval(interval);
  }, []);

  const handleSend = () => {
    if (!input.trim()) return;
    
    const userMsg = input.trim();
    setMessages(prev => [...prev, { role: "user", text: userMsg }]);
    setInput("");
    setIsTyping(true);

    setTimeout(() => {
      const response = generateAIResponse(userMsg);
      setMessages(prev => [...prev, { role: "ai", text: response }]);
      setIsTyping(false);
    }, 800 + Math.random() * 500);
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === "Enter") handleSend();
  };

  return (
    <div className="fixed bottom-8 right-8 z-[100]">
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, scale: 0.8, y: 20, transformOrigin: "bottom right" }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.8, y: 20 }}
            className="absolute bottom-20 right-0 w-[350px] bg-black border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden flex flex-col h-[500px]"
          >
            {/* Header */}
            <div className="p-5 flex items-center justify-between border-b border-white/10 bg-black sticky top-0 z-10 shrink-0">
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-accent flex items-center justify-center text-white shadow-lg">
                  <Bot size={20} />
                </div>
                <div>
                  <h3 className="text-white font-bold tracking-tight leading-tight">AI Assistant</h3>
                  <p className="text-white/50 text-[10px] uppercase tracking-widest font-bold">Resume Bot</p>
                </div>
              </div>
              <button 
                onClick={() => setIsOpen(false)}
                className="w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white hover:bg-white/10 transition-colors"
              >
                <X size={16} />
              </button>
            </div>

            {/* Chat Area */}
            <div className="flex-1 overflow-y-auto p-5 space-y-4 scrollbar-thin scrollbar-thumb-white/10">
              {messages.map((msg, i) => (
                <div key={i} className={`flex items-end gap-2 ${msg.role === "user" ? "flex-row-reverse" : ""}`}>
                  <div className={`w-6 h-6 rounded-full flex flex-shrink-0 items-center justify-center ${msg.role === "user" ? "bg-white/10 text-white" : "bg-accent text-white"}`}>
                    {msg.role === "user" ? <User size={12} /> : <Bot size={12} />}
                  </div>
                  <div className={`max-w-[75%] p-3 text-sm rounded-2xl ${
                    msg.role === "user" 
                      ? "bg-white/10 text-white rounded-br-sm" 
                      : "bg-accent/20 text-white rounded-bl-sm border border-accent/20"
                  }`}>
                    {msg.text}
                  </div>
                </div>
              ))}
              
              {isTyping && (
                <div className="flex items-end gap-2">
                  <div className="w-6 h-6 rounded-full bg-accent flex items-center justify-center text-white">
                    <Bot size={12} />
                  </div>
                  <div className="bg-accent/20 text-white p-3 rounded-2xl rounded-bl-sm border border-accent/20 flex gap-1">
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.2 }} className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.2 }} className="w-1.5 h-1.5 rounded-full bg-accent" />
                    <motion.div animate={{ opacity: [0.4, 1, 0.4] }} transition={{ repeat: Infinity, duration: 1.2, delay: 0.4 }} className="w-1.5 h-1.5 rounded-full bg-accent" />
                  </div>
                </div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input Area */}
            <div className="p-4 bg-black border-t border-white/10 shrink-0">
              <div className="relative flex items-center">
                <input
                  type="text"
                  value={input}
                  onChange={(e) => setInput(e.target.value)}
                  onKeyDown={handleKeyDown}
                  placeholder="Ask about my resume..."
                  className="w-full bg-white/5 border border-white/10 rounded-full py-3 pl-4 pr-12 text-sm text-white placeholder-white/30 focus:outline-none focus:border-accent/50 transition-colors"
                />
                <button 
                  onClick={handleSend}
                  disabled={!input.trim() || isTyping}
                  className="absolute right-2 top-1/2 -translate-y-1/2 w-8 h-8 rounded-full bg-accent flex items-center justify-center text-white disabled:opacity-50 disabled:cursor-not-allowed hover:bg-accent/90 transition-colors"
                >
                  <Send size={14} className="-ml-0.5 mt-0.5" />
                </button>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>

      <AnimatePresence>
        {!isOpen && showTooltip && (
          <motion.div
            initial={{ opacity: 0, x: 10, scale: 0.9 }}
            animate={{ opacity: 1, x: 0, scale: 1 }}
            exit={{ opacity: 0, x: 10, scale: 0.9 }}
            className="absolute right-[80px] top-1/2 -translate-y-1/2 whitespace-nowrap bg-neutral-900 text-white text-[13px] font-semibold px-4 py-2.5 rounded-2xl shadow-xl pointer-events-none flex items-center"
          >
            Got a question? Ask me!
            <div className="absolute -right-1.5 top-1/2 -translate-y-1/2 border-y-[6px] border-y-transparent border-l-[6px] border-l-neutral-900" />
          </motion.div>
        )}
      </AnimatePresence>

      <motion.button
        whileHover={{ scale: 1.1 }}
        whileTap={{ scale: 0.9 }}
        onClick={() => setIsOpen(!isOpen)}
        className={`w-16 h-16 rounded-full flex items-center justify-center shadow-[0_0_40px_rgba(var(--accent),0.3)] transition-all duration-500 bg-accent text-white ${isOpen ? 'rotate-90' : ''}`}
      >
        {isOpen ? <X size={28} /> : <MessageSquare size={28} />}
      </motion.button>
    </div>
  );
}
