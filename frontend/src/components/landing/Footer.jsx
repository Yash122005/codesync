import { motion } from 'framer-motion';
import { Code2, Github, Linkedin, Twitter, Heart } from 'lucide-react';
import { Link } from 'react-router-dom';
import { fadeInUp, staggerContainer } from '../../animations/variants';

/**
 * Footer — Landing page footer with links and branding.
 */
export default function Footer() {
  return (
    <footer className="relative border-t border-white/[0.04] py-12 sm:py-14 px-4 sm:px-6 lg:px-8">
      <div className="max-w-7xl mx-auto">
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={staggerContainer}
          className="flex flex-col md:flex-row items-center justify-between gap-8"
        >
          {/* Logo + tagline */}
          <motion.div variants={fadeInUp} className="flex flex-col items-center md:items-start gap-2">
            <Link to="/" className="flex items-center gap-2">
              <div className="w-8 h-8 rounded-lg bg-gradient-to-br from-primary-600 to-accent-500 flex items-center justify-center">
                <Code2 size={16} className="text-white" />
              </div>
              <span className="text-lg font-bold text-white">CodeSync</span>
            </Link>
            <p className="text-sm text-gray-500">
              Realtime collaborative coding for developers.
            </p>
          </motion.div>

          {/* Social Links */}
          <motion.div variants={fadeInUp} className="flex items-center gap-4">
            {[
              { icon: Github, href: 'https://github.com', label: 'GitHub' },
              { icon: Linkedin, href: 'https://linkedin.com', label: 'LinkedIn' },
              { icon: Twitter, href: 'https://twitter.com', label: 'Twitter' },
            ].map((social) => (
              <a
                key={social.label}
                href={social.href}
                target="_blank"
                rel="noopener noreferrer"
                className="w-9 h-9 rounded-xl glass flex items-center justify-center text-gray-500 hover:text-white hover:bg-white/[0.08] transition-all"
                aria-label={social.label}
              >
                <social.icon size={16} />
              </a>
            ))}
          </motion.div>
        </motion.div>

        {/* Bottom */}
        <motion.div
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={fadeInUp}
          className="mt-10 pt-6 border-t border-white/[0.04] flex flex-col sm:flex-row items-center justify-between gap-4"
        >
          <p className="text-xs text-gray-600">
            © {new Date().getFullYear()} CodeSync. All rights reserved.
          </p>
          <p className="text-xs text-gray-600 flex items-center gap-1">
            Made with <Heart size={12} className="text-red-500 fill-red-500" /> by Yash, for developers
          </p>
        </motion.div>
      </div>
    </footer>
  );
}
