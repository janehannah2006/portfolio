import { motion } from 'motion/react';

export default function About() {
  const profileImage = "https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=800&q=80";

  return (
    <motion.section
      id="about"
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      className="h-full bg-white border border-zinc-200 rounded-3xl p-6 shadow-sm flex flex-col gap-4 overflow-hidden"
    >
      <div className="flex items-center gap-4 mb-2">
        <div className="w-16 h-16 rounded-2xl bg-indigo-100 flex items-center justify-center text-3xl shrink-0">
          👩‍💻
        </div>
        <h2 className="text-xl font-bold">About Me</h2>
      </div>
      
      <div className="space-y-4 flex-1">
        <div className="rounded-2xl overflow-hidden shadow-md max-h-48">
          <img
            src={profileImage}
            alt="Jane Hannah"
            className="object-cover w-full h-full"
            referrerPolicy="no-referrer"
          />
        </div>
        
        <p className="text-lg font-semibold text-zinc-800">Hi, I am JANE HANNAH.</p>
        <p className="text-sm leading-relaxed text-zinc-500 italic">
          "I am an aspiring Full Stack Developer passionate about web development, AI, and software engineering."
        </p>
        
        <div className="pt-2 flex flex-wrap gap-2">
          <span className="px-3 py-1 bg-zinc-100 rounded-full text-[10px] font-medium uppercase tracking-wider">Available for Hire</span>
          <span className="px-3 py-1 bg-zinc-100 rounded-full text-[10px] font-medium uppercase tracking-wider">Open Source</span>
        </div>
      </div>
    </motion.section>
  );
}
