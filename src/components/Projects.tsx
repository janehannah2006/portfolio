import { motion } from 'motion/react';

const projects = [
  {
    id: '01',
    title: 'Paradise Nursery Shopping App',
    description: 'E-commerce solution for botanical enthusiasts.',
  },
  {
    id: '02',
    title: 'AI Vision Guard Project',
    description: 'Object detection and security monitoring system.',
  },
  {
    id: '03',
    title: 'Portfolio Website',
    description: 'Interactive Bento-style professional showcase.',
  },
];

export default function Projects() {
  return (
    <motion.section
      id="projects"
      initial={{ opacity: 0, x: 20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      className="h-full bg-zinc-900 text-white border border-zinc-800 rounded-3xl p-6 shadow-xl flex flex-col overflow-hidden"
    >
      <h2 className="text-lg font-bold mb-4 flex items-center gap-2 tracking-tight">
        <span className="w-2 h-2 rounded-full bg-indigo-400 animate-pulse"></span>
        Featured Projects
      </h2>
      
      <div className="space-y-3 flex-1">
        {projects.map((project, index) => (
          <motion.div
            key={project.id}
            initial={{ opacity: 0, y: 10 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ delay: index * 0.1 }}
            className="p-3 bg-zinc-800 rounded-2xl border border-zinc-700 hover:border-indigo-500 cursor-default transition-all group"
          >
            <div className="text-[10px] text-indigo-400 font-mono mb-0.5">{project.id}</div>
            <h3 className="font-bold text-sm tracking-tight group-hover:text-indigo-300 transition-colors">
              {project.title}
            </h3>
            <p className="text-[9px] text-zinc-400 mt-1 leading-relaxed">
              {project.description}
            </p>
          </motion.div>
        ))}
      </div>
    </motion.section>
  );
}
