/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { motion } from 'motion/react';
import { Mail, ArrowRight, Smartphone, Settings } from 'lucide-react';

export default function App() {
  return (
    <div className="min-h-screen bg-brand-bg flex flex-col font-sans selection:bg-brand-accent selection:text-white">
      {/* Header */}
      <header className="p-8 md:p-12">
        <motion.div 
          initial={{ opacity: 0, y: -10 }}
          animate={{ opacity: 1, y: 0 }}
          className="font-display font-bold text-xl tracking-tight text-brand-ink"
        >
          JAB Studios <span className="text-brand-accent">LLC</span>
        </motion.div>
      </header>

      {/* Main Content */}
      <main className="flex-grow flex items-center px-8 md:px-12">
        <div className="max-w-4xl w-full mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: "easeOut" }}
          >
            <div className="flex gap-4 mb-8 text-brand-accent">
              <Smartphone className="w-5 h-5" />
              <Settings className="w-5 h-5" />
            </div>

            <h1 className="text-5xl md:text-8xl font-display font-bold tracking-tight text-brand-ink leading-[1.05] mb-12">
              JAB Studios LLC <br />
              <span className="text-brand-muted font-light italic">builds mobile applications and software solutions.</span>
            </h1>

            <div className="flex flex-col md:flex-row items-start md:items-center gap-12 mt-16 pt-16 border-t border-slate-100">
              <div className="space-y-4">
                <p className="text-[10px] uppercase font-bold tracking-[0.3em] text-brand-muted">Get in Touch</p>
                <a 
                  href="mailto:team@jabstudios.app" 
                  className="group flex items-center gap-4 text-2xl md:text-3xl font-display font-medium text-brand-ink hover:text-brand-accent transition-colors"
                >
                  team@jabstudios.app
                  <ArrowRight className="w-6 h-6 group-hover:translate-x-2 transition-transform" />
                </a>
              </div>
            </div>
          </motion.div>
        </div>
      </main>

      {/* Footer */}
      <footer className="p-8 md:p-12">
        <div className="max-w-7xl mx-auto flex justify-between items-center text-[10px] uppercase font-bold tracking-widest text-brand-muted">
          <div>JAB Studios LLC</div>
          <div>© 2026 JAB Studios LLC</div>
        </div>
      </footer>

      {/* Abstract Background Detail */}
      <div className="fixed inset-0 pointer-events-none -z-10 bg-[radial-gradient(circle_at_top_right,_var(--color-brand-surface)_0%,_transparent_50%)]" />
    </div>
  );
}

