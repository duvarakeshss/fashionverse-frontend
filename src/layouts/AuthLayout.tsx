import { Outlet } from 'react-router';
import { motion } from 'framer-motion';
import { Sparkles } from 'lucide-react';
import { pageFadeVariants } from '@/animations/variants/page.variants';
import { MannequinScene } from '@/features/auth/components/MannequinScene';
import '@/features/auth/components/MannequinScene.css';

/**
 * Auth layout — split-screen design.
 * Left: Premium branding panel with 3D mannequin scene (hidden on mobile).
 * Right: Auth form content with animated entry.
 */
export function AuthLayout() {
  return (
    <div className="flex min-h-dvh">
      {/* Left panel — mannequin branding */}
      <div className="bg-primary relative hidden overflow-hidden lg:flex lg:w-1/2">
        {/* Gradient overlay */}
        <div className="absolute inset-0 bg-gradient-to-br from-black/10 via-transparent to-black/20" />

        {/* 3D Mannequin scene — background */}
        <div className="absolute inset-0 flex items-center justify-center">
          <MannequinScene />
        </div>

        {/* Center branding content — overlaid on mannequin */}
        <div className="relative z-10 flex flex-1 flex-col items-center justify-between p-12">
          {/* Top: Logo + Title */}
          <motion.div
            initial={{ opacity: 0, y: -16 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.8, ease: [0.25, 0.1, 0.25, 1] }}
            className="flex flex-col items-center pt-8"
          >
            {/* Logo mark */}
            <motion.div
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.2, duration: 0.6 }}
              className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/10 bg-white/5 backdrop-blur-sm"
            >
              <Sparkles className="text-primary-foreground h-7 w-7" />
            </motion.div>

            <motion.h1
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.3, duration: 0.6 }}
              className="text-primary-foreground text-3xl font-bold tracking-tight"
            >
              FashionVerse
            </motion.h1>
          </motion.div>

          {/* Spacer — mannequin fills center */}
          <div className="flex-1" />

          {/* Bottom: Tagline + Feature pills */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.5, duration: 0.7 }}
            className="flex flex-col items-center pb-4"
          >
            <motion.p
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.6, duration: 0.6 }}
              className="text-primary-foreground/50 mb-5 text-center text-sm font-light leading-relaxed"
            >
              Your AI-powered personal stylist.
              <br />
              Digitize your wardrobe, discover your style.
            </motion.p>

            {/* Feature pills */}
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8, duration: 0.6 }}
              className="flex flex-wrap items-center justify-center gap-2"
            >
              {['Smart Closet', 'AI Outfits', 'Style Analytics'].map((feature) => (
                <span
                  key={feature}
                  className="rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs text-white/50 backdrop-blur-sm"
                >
                  {feature}
                </span>
              ))}
            </motion.div>
          </motion.div>
        </div>
      </div>

      {/* Right panel — form */}
      <div className="flex w-full items-center justify-center px-6 py-12 lg:w-1/2">
        <motion.div
          variants={pageFadeVariants}
          initial="initial"
          animate="enter"
          exit="exit"
          className="w-full max-w-md"
        >
          <Outlet />
        </motion.div>
      </div>
    </div>
  );
}
