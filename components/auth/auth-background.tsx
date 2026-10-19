"use client"

import { motion } from "framer-motion"

export function AuthBackground() {
  return (
    <div className="min-h-screen w-full relative overflow-hidden bg-background">
      {/* Animated gradient blobs */}

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.45 }}
        transition={{ duration: 1.2, repeat: Infinity, repeatType: "reverse" }}
        className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-primary/20 blur-[120px] pointer-events-none"
      />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.35 }}
        transition={{
          duration: 1.6,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 0.4,
        }}
        className="absolute top-[20%] right-[-15%] w-[500px] h-[500px] rounded-full bg-accent/20 blur-[120px] pointer-events-none"
      />

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 0.3 }}
        transition={{
          duration: 2,
          repeat: Infinity,
          repeatType: "reverse",
          delay: 0.8,
        }}
        className="absolute bottom-[-15%] left-[20%] w-[550px] h-[550px] rounded-full bg-secondary/20 blur-[120px] pointer-events-none"
      />

      {/* Subtle grain overlay for texture/depth */}
      <div className="absolute inset-0 opacity-15 pointer-events-none" style={{ backgroundImage: "url(\"data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='noiseFilter'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.65' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23noiseFilter)' opacity='1'/%3E%3C/svg%3E\")" }} />
    </div>
  )
}
