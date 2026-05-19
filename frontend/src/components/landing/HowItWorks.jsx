import { motion } from 'framer-motion';
import { Plus, Share2, Code2 } from 'lucide-react';
import { fadeInUp, staggerContainer } from '../../animations/variants';

const steps = [
  {
    num: '01',
    icon: Plus,
    title: 'Create a Room',
    desc: 'Click "Start Coding" to generate a unique collaborative session instantly.',
    color: '#8B5CF6',
  },
  {
    num: '02',
    icon: Share2,
    title: 'Share the Link',
    desc: 'Copy the invite link and send it to your teammates — no sign-up required.',
    color: '#06B6D4',
  },
  {
    num: '03',
    icon: Code2,
    title: 'Code Together',
    desc: 'Start editing in realtime with live cursors, syntax highlighting, and zero conflicts.',
    color: '#3B82F6',
  },
];

/**
 * HowItWorks — 3-step visual workflow section.
 */
export default function HowItWorks() {
  return (
    <section id="how-it-works" className="relative py-20 sm:py-28 px-4 sm:px-6 lg:px-8">
      <div className="max-w-5xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          variants={staggerContainer}
          className="text-center mb-16"
        >
          <motion.p variants={fadeInUp} className="text-sm text-accent-500 font-semibold mb-3 uppercase tracking-wider">
            How It Works
          </motion.p>
          <motion.h2 variants={fadeInUp} className="text-3xl sm:text-4xl md:text-5xl font-bold text-white">
            Three steps to{' '}
            <span className="gradient-text">collaboration</span>
          </motion.h2>
        </motion.div>

        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-50px' }}
          variants={staggerContainer}
          className="grid grid-cols-1 md:grid-cols-3 gap-8 relative"
        >
          {/* Connecting line (desktop) */}
          <div className="hidden md:block absolute top-16 left-[16%] right-[16%] h-px bg-gradient-to-r from-primary-600/40 via-accent-500/40 to-blue-500/40" />

          {steps.map((step, i) => (
            <motion.div
              key={step.num}
              variants={fadeInUp}
              className="relative flex flex-col items-center text-center"
            >
              {/* Step Number Circle */}
              <div
                className="w-16 h-16 rounded-2xl flex items-center justify-center mb-6 relative z-10"
                style={{
                  background: `linear-gradient(135deg, ${step.color}20, ${step.color}10)`,
                  border: `1px solid ${step.color}30`,
                }}
              >
                <step.icon size={24} style={{ color: step.color }} />
              </div>

              {/* Step Number */}
              <span
                className="text-xs font-bold mb-2 uppercase tracking-widest"
                style={{ color: step.color }}
              >
                Step {step.num}
              </span>

              <h3 className="text-xl font-semibold text-white mb-3">{step.title}</h3>
              <p className="text-sm text-gray-400 leading-relaxed max-w-xs">{step.desc}</p>
            </motion.div>
          ))}
        </motion.div>
      </div>
    </section>
  );
}
