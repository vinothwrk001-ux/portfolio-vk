import { useEffect, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useReducedMotion } from '../../hooks/useReducedMotion';
import { profile } from '../../data/profile';

const SESSION_KEY = 'vk_intro_seen';

export function WelcomeIntro() {
  const prefersReduced = useReducedMotion();
  const [visible, setVisible] = useState(() => {
    if (typeof window === 'undefined') return false;
    try {
      return !sessionStorage.getItem(SESSION_KEY);
    } catch {
      return false;
    }
  });
  const [phase, setPhase] = useState('stroke');

  useEffect(() => {
    if (!visible) return undefined;

    if (prefersReduced) {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {}
      setVisible(false);
      return undefined;
    }

    const t1 = setTimeout(() => setPhase('wordmark'), 520);
    const t2 = setTimeout(() => {
      try {
        sessionStorage.setItem(SESSION_KEY, '1');
      } catch {}
      setVisible(false);
    }, 1150);

    return () => {
      clearTimeout(t1);
      clearTimeout(t2);
    };
  }, [visible, prefersReduced]);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          key="welcome-intro"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, transition: { duration: 0.28, ease: 'easeOut' } }}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#F5F5F7] dark:bg-[#000000] pointer-events-none select-none"
          aria-hidden="true"
        >
          {/* Subtle Apple radial studio glow */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 0.85 }}
            transition={{ duration: 0.35 }}
            className="absolute inset-0 bg-arch-grid"
          />

          <div className="relative flex flex-col items-center gap-4">
            {/* Initials VK line-stroke reveal (same animation, Apple colors) */}
            <svg
              viewBox="0 0 120 64"
              className="w-28 h-16 overflow-visible"
              fill="none"
            >
              <motion.path
                d="M16 14 L34 50 L52 14"
                stroke="#1D1D1F"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, ease: 'easeInOut' }}
              />
              <motion.path
                d="M66 14 V50 M66 32 L92 14 M74 27 L94 50"
                stroke="#0071E3"
                strokeWidth="3.5"
                strokeLinecap="round"
                strokeLinejoin="round"
                initial={{ pathLength: 0 }}
                animate={{ pathLength: 1 }}
                transition={{ duration: 0.45, delay: 0.08, ease: 'easeInOut' }}
              />
            </svg>

            {/* Wordmark transition */}
            <motion.div
              initial={{ opacity: 0, y: 6, letterSpacing: '0.35em' }}
              animate={
                phase === 'wordmark'
                  ? { opacity: 1, y: 0, letterSpacing: '0.2em' }
                  : { opacity: 0, y: 6, letterSpacing: '0.35em' }
              }
              transition={{ duration: 0.28, ease: 'easeOut' }}
              className="font-display text-sm font-semibold text-[#1D1D1F] dark:text-[#F5F5F7]"
            >
              {profile.wordmark}
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
