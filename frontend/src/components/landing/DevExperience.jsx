import { motion } from 'framer-motion';
import { GitBranch, Wifi, Clock, WifiOff } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../animations/variants';

const points = [
  {
    icon: GitBranch,
    title: 'CRDT Architecture',
    desc: 'Yjs uses Conflict-free Replicated Data Types to ensure every client converges to the same state, regardless of edit order or network conditions.',
  },
  {
    icon: Wifi,
    title: 'Realtime Sync',
    desc: 'Binary-encoded updates are transmitted over WebSockets via Socket.IO, ensuring sub-50ms propagation between all connected editors.',
  },
  {
    icon: Clock,
    title: 'Low Latency',
    desc: 'Local-first editing means your keystrokes are never blocked by the network. Updates are applied optimistically and synced in the background.',
  },
  {
    icon: WifiOff,
    title: 'Offline Ready',
    desc: 'Lost your connection? Keep editing. Yjs queues all changes locally and reconciles automatically when you reconnect.',
  },
];

/**
 * DevExperience — CRDT architecture explanation section.
 */
export default function DevExperience() {
  return (
    <section className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
        >
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 lg:gap-20 items-center">
            {/* Left — Text */}
            <div>
              <motion.p variants={fadeInUp} className="text-sm text-accent-500 font-semibold mb-3 uppercase tracking-wider">
                Developer Experience
              </motion.p>
              <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl font-bold text-white mb-5">
                Built for developers,{' '}
                <span className="gradient-text">by developers</span>
              </motion.h2>
              <motion.p variants={fadeInUp} className="text-gray-400 mb-8 leading-relaxed">
                CodeSync leverages cutting-edge distributed systems research to deliver
                a collaboration experience that feels like magic.
              </motion.p>

              <div className="space-y-5">
                {points.map((point) => (
                  <motion.div
                    key={point.title}
                    variants={fadeInUp}
                    className="flex gap-4"
                  >
                    <div className="w-11 h-11 rounded-xl bg-white/[0.04] border border-white/[0.06] flex items-center justify-center shrink-0">
                      <point.icon size={18} className="text-primary-400" />
                    </div>
                    <div>
                      <h3 className="text-sm font-semibold text-white mb-1.5">{point.title}</h3>
                      <p className="text-xs text-gray-500 leading-relaxed">{point.desc}</p>
                    </div>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Right — Architecture Diagram */}
            <motion.div variants={fadeInUp} className="relative">
              <div className="glass-strong rounded-2xl p-8 lg:p-10">
                <p className="text-xs text-gray-500 uppercase tracking-wider font-semibold mb-6">
                  Sync Architecture
                </p>

                {/* Client A */}
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-8 h-8 rounded-full bg-blue-500 flex items-center justify-center text-xs font-bold text-white">A</div>
                  <div className="flex-1 h-8 rounded-lg bg-blue-500/10 border border-blue-500/20 flex items-center px-3">
                    <span className="text-xs text-blue-400 font-mono">Y.Text → edit("hello")</span>
                  </div>
                </div>

                {/* Sync arrows */}
                <div className="flex items-center justify-center gap-2 py-2">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
                  <span className="text-[10px] text-primary-400 font-semibold px-2">CRDT SYNC</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-primary-500/40 to-transparent" />
                </div>

                {/* Server */}
                <div className="flex items-center gap-3 my-4">
                  <div className="w-8 h-8 rounded-lg bg-primary-600/20 border border-primary-500/20 flex items-center justify-center">
                    <Wifi size={14} className="text-primary-400" />
                  </div>
                  <div className="flex-1 h-8 rounded-lg bg-primary-500/5 border border-primary-500/10 flex items-center px-3">
                    <span className="text-xs text-primary-300 font-mono">Socket.IO → broadcast(update)</span>
                  </div>
                </div>

                {/* Sync arrows */}
                <div className="flex items-center justify-center gap-2 py-2">
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent-500/40 to-transparent" />
                  <span className="text-[10px] text-accent-400 font-semibold px-2">MERGE</span>
                  <div className="flex-1 h-px bg-gradient-to-r from-transparent via-accent-500/40 to-transparent" />
                </div>

                {/* Client B */}
                <div className="flex items-center gap-3 mt-4">
                  <div className="w-8 h-8 rounded-full bg-green-500 flex items-center justify-center text-xs font-bold text-white">B</div>
                  <div className="flex-1 h-8 rounded-lg bg-green-500/10 border border-green-500/20 flex items-center px-3">
                    <span className="text-xs text-green-400 font-mono">Y.Text → apply(update) ✓</span>
                  </div>
                </div>

                <p className="text-[10px] text-gray-600 mt-6 text-center">
                  Both clients converge to the same state — guaranteed by CRDT math
                </p>
              </div>
            </motion.div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
