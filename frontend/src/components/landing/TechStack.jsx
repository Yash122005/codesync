import { motion } from 'framer-motion';
import { fadeInUp, staggerContainer, hoverScale } from '../../animations/variants';

const techs = [
  { name: 'React', color: '#61DAFB', bg: 'rgba(97,218,251,0.1)' },
  { name: 'Monaco', color: '#007ACC', bg: 'rgba(0,122,204,0.1)' },
  { name: 'Yjs', color: '#22C55E', bg: 'rgba(34,197,94,0.1)' },
  { name: 'Socket.IO', color: '#ffffff', bg: 'rgba(255,255,255,0.06)' },
  { name: 'Tailwind', color: '#06B6D4', bg: 'rgba(6,182,212,0.1)' },
  { name: 'Node.js', color: '#68A063', bg: 'rgba(104,160,99,0.1)' },
  { name: 'Vite', color: '#646CFF', bg: 'rgba(100,108,255,0.1)' },
  { name: 'Zustand', color: '#F59E0B', bg: 'rgba(245,158,11,0.1)' },
];

/**
 * TechStack — Animated tech stack badge showcase.
 */
export default function TechStack() {
  return (
    <section id="tech-stack" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.p variants={fadeInUp} className="text-sm text-primary-400 font-semibold mb-3 uppercase tracking-wider">
            Tech Stack
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-4">
            Built with the{' '}
            <span className="gradient-text">best tools</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-400 text-lg max-w-xl mx-auto">
            Modern, battle-tested technologies powering every aspect of collaboration.
          </motion.p>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
          className="flex flex-wrap justify-center gap-4"
        >
          {techs.map((tech) => (
            <motion.div
              key={tech.name}
              variants={fadeInUp}
              whileHover={{ ...hoverScale, y: -4 }}
              className="flex items-center gap-3 px-6 py-3.5 rounded-2xl glass cursor-default transition-all"
              style={{ borderColor: `${tech.color}15` }}
            >
              <div
                className="w-3 h-3 rounded-full"
                style={{ backgroundColor: tech.color }}
              />
              <span className="text-sm font-semibold" style={{ color: tech.color }}>
                {tech.name}
              </span>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
