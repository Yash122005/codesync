import { useState } from 'react';
import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { ArrowRight, Github, Play } from 'lucide-react';
import { fadeInUp, staggerSlow, floatingAnimation, glowPulse } from '../../animations/variants';

/**
 * Hero — Animated hero section with headline, CTAs, and code mockup.
 */
export default function Hero() {
  const [roomId] = useState(() => crypto.randomUUID());

  return (
    <section className="relative min-h-screen flex items-center justify-center overflow-hidden pt-16 pb-20">
      {/* Background Effects */}
      <div className="absolute inset-0">
        {/* Animated grid */}
        <div className="absolute inset-0 grid-bg opacity-50" />

        {/* Glow orbs */}
        <motion.div
          animate={glowPulse}
          className="absolute top-1/4 left-1/4 w-96 h-96 bg-primary-600/20 rounded-full blur-[120px]"
        />
        <motion.div
          animate={{ ...glowPulse, transition: { ...glowPulse.transition, delay: 1 } }}
          className="absolute bottom-1/4 right-1/4 w-80 h-80 bg-accent-500/15 rounded-full blur-[100px]"
        />
        <motion.div
          animate={{ ...glowPulse, transition: { ...glowPulse.transition, delay: 2 } }}
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-blue-500/5 rounded-full blur-[150px]"
        />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <motion.div
          variants={staggerSlow}
          initial="hidden"
          animate="visible"
          className="text-center"
        >
          {/* Badge */}
          <motion.div variants={fadeInUp} className="flex justify-center mb-8">
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full glass text-xs text-gray-300 font-medium">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              Realtime Collaborative Coding
            </div>
          </motion.div>

          {/* Headline */}
          <motion.h1
            variants={fadeInUp}
            className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-extrabold tracking-tight leading-[1.08] mb-8"
          >
            <span className="text-white">Code Together.</span>
            <br />
            <span className="gradient-text-warm">Instantly.</span>
          </motion.h1>

          {/* Subheadline */}
          <motion.p
            variants={fadeInUp}
            className="text-base sm:text-lg text-gray-400 max-w-xl mx-auto mb-12 leading-relaxed"
          >
            Realtime multiplayer coding powered by CRDTs, WebSockets, and Monaco Editor.
            No setup. No conflicts. Just code.
          </motion.p>

          {/* CTAs */}
          <motion.div
            variants={fadeInUp}
            className="flex flex-col sm:flex-row items-center justify-center gap-4"
          >
            <Link
              to={`/editor/${roomId}`}
              className="group flex items-center gap-2 px-7 py-3.5 rounded-2xl bg-gradient-to-r from-primary-600 to-primary-500 text-white font-semibold text-base hover:shadow-xl hover:shadow-primary-600/25 transition-all hover:-translate-y-0.5"
            >
              <Play size={18} fill="currentColor" />
              Start Coding
              <ArrowRight size={16} className="group-hover:translate-x-1 transition-transform" />
            </Link>

            <a
              href="https://github.com"
              target="_blank"
              rel="noopener noreferrer"
              className="flex items-center gap-2 px-7 py-3.5 rounded-2xl glass hover:bg-white/[0.08] text-gray-300 hover:text-white font-medium text-base transition-all"
            >
              <Github size={18} />
              GitHub
            </a>
          </motion.div>

          {/* Floating Avatars */}
          <motion.div
            variants={fadeInUp}
            className="flex justify-center mt-14 mb-10"
          >
            <div className="flex items-center">
              <div className="flex -space-x-3">
                {['#EF4444', '#3B82F6', '#22C55E', '#F59E0B', '#8B5CF6'].map((color, i) => (
                  <motion.div
                    key={i}
                    animate={floatingAnimation}
                    transition={{ ...floatingAnimation.transition, delay: i * 0.3 }}
                    className="w-10 h-10 rounded-full border-2 border-surface-950 flex items-center justify-center text-sm font-bold text-white shadow-lg"
                    style={{ backgroundColor: color }}
                  >
                    {['A', 'B', 'C', 'D', 'E'][i]}
                  </motion.div>
                ))}
              </div>
              <span className="ml-4 text-sm text-gray-500">5+ developers coding live</span>
            </div>
          </motion.div>

          {/* Code Mockup */}
          <motion.div
            variants={fadeInUp}
            className="max-w-3xl mx-auto"
          >
            <div className="glass-strong rounded-2xl overflow-hidden shadow-2xl shadow-primary-600/5">
              {/* Window Chrome */}
              <div className="flex items-center gap-2 px-4 py-3 border-b border-white/[0.06]">
                <div className="flex gap-1.5">
                  <div className="w-3 h-3 rounded-full bg-red-500/80" />
                  <div className="w-3 h-3 rounded-full bg-yellow-500/80" />
                  <div className="w-3 h-3 rounded-full bg-green-500/80" />
                </div>
                <div className="flex-1 text-center">
                  <span className="text-xs text-gray-500 font-mono">collaborative-session.js</span>
                </div>
              </div>

              {/* Code Content */}
              <div className="p-6 font-mono text-sm text-left leading-relaxed">
                <div className="text-gray-500">{'// 🚀 Realtime collaborative editing with CRDTs'}</div>
                <div>
                  <span className="text-purple-400">import</span>
                  <span className="text-gray-300">{' { '}</span>
                  <span className="text-cyan-400">CodeSync</span>
                  <span className="text-gray-300">{' } '}</span>
                  <span className="text-purple-400">from</span>
                  <span className="text-green-400">{" '@codesync/core'"}</span>
                </div>
                <div className="mt-2">
                  <span className="text-purple-400">const</span>
                  <span className="text-blue-400"> session</span>
                  <span className="text-gray-300">{' = '}</span>
                  <span className="text-purple-400">await</span>
                  <span className="text-yellow-400">{' CodeSync'}</span>
                  <span className="text-gray-300">.create({'{'}</span>
                </div>
                <div className="pl-6">
                  <span className="text-cyan-400">room</span>
                  <span className="text-gray-300">: </span>
                  <span className="text-green-400">"team-project"</span>
                  <span className="text-gray-300">,</span>
                </div>
                <div className="pl-6">
                  <span className="text-cyan-400">language</span>
                  <span className="text-gray-300">: </span>
                  <span className="text-green-400">"javascript"</span>
                  <span className="text-gray-300">,</span>
                </div>
                <div className="pl-6">
                  <span className="text-cyan-400">sync</span>
                  <span className="text-gray-300">: </span>
                  <span className="text-orange-400">true</span>
                </div>
                <div>
                  <span className="text-gray-300">{'})'}</span>
                </div>
                <div className="mt-2 flex items-center">
                  <span className="text-gray-500">{'// '}</span>
                  <span className="text-gray-500">Everyone sees changes instantly</span>
                  <span className="inline-block w-2 h-4 bg-primary-500 ml-1 animate-pulse" />
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </section>
  );
}
