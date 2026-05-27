import { motion } from 'motion/react';
import { FileCode, Layout, Terminal, Code2, Database } from 'lucide-react';

const skills = [
  { name: 'HTML', icon: FileCode, color: 'text-orange-600', bg: 'bg-orange-100' },
  { name: 'CSS', icon: Layout, color: 'text-blue-600', bg: 'bg-blue-100' },
  { name: 'JavaScript', icon: Terminal, color: 'text-yellow-600', bg: 'bg-yellow-100' },
  { name: 'React', icon: Code2, color: 'text-sky-600', bg: 'bg-sky-100' },
  { name: 'Python', icon: Database, color: 'text-emerald-600', bg: 'bg-emerald-100' },
];

export default function Skills() {
  return (
    <motion.section
      id="skills"
      initial={{ opacity: 0, scale: 0.95 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true }}
      className="h-full bg-white border border-zinc-200 rounded-3xl p-5 shadow-sm overflow-hidden"
    >
      <h2 className="text-xs font-bold uppercase tracking-widest text-zinc-400 mb-4">Primary Skills</h2>
      <div className="flex justify-between items-center gap-2">
        {skills.map((skill, index) => (
          <motion.div
            key={skill.name}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.05 }}
            className="flex flex-col items-center gap-2 group flex-1"
          >
            <div className={`w-full aspect-square max-w-[48px] ${skill.bg} ${skill.color} rounded-xl flex items-center justify-center border border-transparent group-hover:border-current transition-all p-2`}>
              <skill.icon className="w-full h-full" />
            </div>
            <span className="text-[9px] sm:text-[10px] font-bold uppercase text-zinc-500 group-hover:text-zinc-900 transition-colors truncate w-full text-center">
              {skill.name}
            </span>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
