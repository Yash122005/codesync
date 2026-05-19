import { motion } from 'framer-motion';
import {
  Zap, Users, Shield, Globe, RefreshCw, Gauge
} from 'lucide-react';
import { fadeInUp, staggerContainer, hoverScale } from '../../animations/variants';

const features = [
  {
    icon: Zap,
    title: 'Realtime Sync',
    desc: 'CRDT-powered synchronization ensures every keystroke is shared instantly without conflicts.',
    gradient: 'from-yellow-500 to-orange-500',
  },
  {
    icon: Users,
    title: 'Multiplayer Cursors',
    desc: 'See exactly where your teammates are typing with color-coded live cursors and selections.',
    gradient: 'from-blue-500 to-cyan-500',
  },
  {
    icon: Shield,
    title: 'Conflict-Free Editing',
    desc: 'Yjs CRDTs mathematically guarantee consistency — no merge conflicts, ever.',
    gradient: 'from-green-500 to-emerald-500',
  },
  {
    icon: Globe,
    title: 'Instant Collaboration',
    desc: 'Create a room, share the link, and start coding together in under 3 seconds.',
    gradient: 'from-purple-500 to-pink-500',
  },
  {
    icon: RefreshCw,
    title: 'Auto Reconnect',
    desc: 'Lost connection? CodeSync automatically reconnects and syncs without losing any work.',
    gradient: 'from-cyan-500 to-blue-500',
  },
  {
    icon: Gauge,
    title: 'Blazing Fast',
    desc: 'WebSocket transport with binary encoding delivers sub-50ms latency for smooth editing.',
    gradient: 'from-red-500 to-rose-500',
  },
];

/**
 * Features — Animated feature cards with glassmorphism.
 */
export default function Features() {
  return (
    <section id="features" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        {/* Section Header */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.p variants={fadeInUp} className="text-sm text-primary-400 font-semibold mb-3 uppercase tracking-wider">
            Features
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-5">
            Everything you need to{' '}
            <span className="gradient-text">code together</span>
          </motion.h2>
          <motion.p variants={fadeInUp} className="text-gray-400 text-lg max-w-2xl mx-auto">
            Built with modern web technologies for a seamless collaborative experience.
          </motion.p>
        </motion.div>

        {/* Feature Cards */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {features.map((feature) => (
            <motion.div
              key={feature.title}
              variants={fadeInUp}
              whileHover={hoverScale}
              className="group glass rounded-2xl p-8 hover:bg-white/[0.05] transition-all duration-300 cursor-default"
            >
              {/* Icon */}
              <div className={`w-12 h-12 rounded-xl bg-gradient-to-br ${feature.gradient} flex items-center justify-center mb-5 shadow-lg group-hover:scale-110 transition-transform`}>
                <feature.icon size={20} className="text-white" />
              </div>

              <h3 className="text-lg font-semibold text-white mb-3">{feature.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed">{feature.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
