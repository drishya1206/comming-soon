"use client"

import CountdownTimer from "@/components/countdown-timer"
import TeamSection from "@/components/team-section"
import { Toaster } from "@/components/ui/toaster"
import { motion } from "framer-motion"
import Image from "next/image"

export default function ComingSoonPage() {
  const launchDate = new Date("2025-09-06T21:00:00+05:30")

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        duration: 0.4,
        staggerChildren: 0.2,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const itemVariants = {
    hidden: { opacity: 0, y: 30, scale: 0.95 },
    visible: {
      opacity: 1,
      y: 0,
      scale: 1,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  const logoVariants = {
    hidden: { opacity: 0, scale: 0.8, rotate: -10 },
    visible: {
      opacity: 1,
      scale: 1,
      rotate: 0,
      transition: {
        duration: 0.2,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
    hover: {
      scale: 1.05,
      rotate: 5,
      transition: {
        duration: 0.2,
        ease: "easeInOut",
      },
    },
  }

  const titleVariants = {
    hidden: { opacity: 0, y: 50 },
    visible: {
      opacity: 1,
      y: 0,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94],
        staggerChildren: 0.1,
      },
    },
  }

  const letterVariants = {
    hidden: { opacity: 0, y: 50, rotateX: -90 },
    visible: {
      opacity: 1,
      y: 0,
      rotateX: 0,
      transition: {
        duration: 0.4,
        ease: [0.25, 0.46, 0.45, 0.94],
      },
    },
  }

  return (
    <div className="w-full bg-black text-white relative overflow-x-hidden">
      {/* Enhanced Vercel-style background with animations */}
      <div className="absolute inset-0">
        {/* Animated grid pattern */}
        <motion.div
          className="absolute inset-0 opacity-20"
          initial={{ opacity: 0 }}
          animate={{ opacity: 0.2 }}
          transition={{ duration: 0.4 }}
          style={{
            backgroundImage: `
              linear-gradient(rgba(255, 255, 255, 0.1) 1px, transparent 1px),
              linear-gradient(90deg, rgba(255, 255, 255, 0.1) 1px, transparent 1px)`,
            backgroundSize: "50px 50px",
          }}
        />

        {/* Animated gradient overlays */}
        <motion.div
          className="absolute inset-0 bg-gradient-to-br from-blue-500/10 via-transparent to-purple-500/10"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5 }}
        />
        <motion.div
          className="absolute inset-0 bg-gradient-to-tl from-cyan-500/5 via-transparent to-pink-500/5"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 1.5, delay: 0.3 }}
        />

        {/* Floating animated radial gradients */}
        <motion.div
          className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, 50, 0],
            y: [0, 30, 0],
            scale: [1, 1.1, 1],
          }}
          transition={{
            duration: 4,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
          }}
        />
        <motion.div
          className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl"
          animate={{
            x: [0, -30, 0],
            y: [0, -50, 0],
            scale: [1, 1.2, 1],
          }}
          transition={{
            duration: 5,
            repeat: Number.POSITIVE_INFINITY,
            ease: "easeInOut",
            delay: 0.5,
          }}
        />
      </div>

      <main className="relative z-10 flex flex-col items-center justify-center min-h-screen px-6 py-6 sm:py-8 md:py-10 lg:py-12">
        <motion.div
          initial="hidden"
          animate="visible"
          variants={containerVariants}
          className="w-full max-w-6xl mx-auto text-center flex flex-col px-4 sm:px-6 md:px-8 lg:px-10"
        >
          {/* Animated Logo */}
          <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
            <div className="flex justify-center">
              <motion.div variants={logoVariants} whileHover="hover" className="cursor-pointer">
                <Image
                  src="/logo.png"
                  alt="GydeXP Logo"
                  width={80}
                  height={80}
                  className="opacity-80 hover:opacity-100 transition-opacity duration-300 sm:w-24 sm:h-24 md:w-28 md:h-28 drop-shadow-2xl"
                />
              </motion.div>
            </div>
          </motion.div>

          {/* Animated Independence Day Badge */}
          <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
            <motion.div
              className="inline-flex items-center gap-2 px-4 py-2 sm:px-5 sm:py-2.5 rounded-full bg-white/5 border border-white/10 backdrop-blur-sm"
              whileHover={{
                scale: 1.05,
                backgroundColor: "rgba(255, 255, 255, 0.1)",
                transition: { duration: 0.2 },
              }}
            >
              <motion.div
                className="w-1.5 h-1.5 sm:w-2 sm:h-2 bg-gradient-to-r from-orange-500 to-green-500 rounded-full"
                animate={{
                  scale: [1, 1.2, 1],
                  opacity: [1, 0.7, 1],
                }}
                transition={{
                  duration: 1,
                  repeat: Number.POSITIVE_INFINITY,
                  ease: "easeInOut",
                }}
              />
              <span className="text-xs sm:text-sm font-medium text-white/80">Launching on 6th September 2025</span>
            </motion.div>
          </motion.div>

          {/* Animated Main Title */}
          <motion.div variants={titleVariants} className="mb-4 sm:mb-6">
            <h1 className="text-4xl sm:text-6xl md:text-7xl lg:text-8xl xl:text-9xl font-black tracking-tight leading-none">
              <motion.span variants={letterVariants}>
                <span className="bg-gradient-to-r from-white via-gray-200 to-gray-400 bg-clip-text text-transparent drop-shadow-2xl">
                  Travel
                </span>
              </motion.span>{" "}
              <motion.span variants={letterVariants}>
                <span className="bg-gradient-to-r from-blue-400 via-cyan-400 to-purple-400 bg-clip-text text-transparent drop-shadow-2xl">
                  Studio
                </span>
              </motion.span>
            </h1>
          </motion.div>

          {/* Animated Subtitle */}
          <motion.div variants={itemVariants} className="mb-8 sm:mb-10">
            <motion.p
              className="text-sm sm:text-lg md:text-xl lg:text-2xl text-gray-400 font-light max-w-2xl mx-auto px-6 py-2"
              whileHover={{
                scale: 1.02,
                transition: { duration: 0.2 },
              }}
            >
              A new era of travel technology by{" "}
              <motion.span
                className="text-white font-medium bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent"
                whileHover={{
                  scale: 1.05,
                  transition: { duration: 0.2 },
                }}
              >
                GydeXP
              </motion.span>
            </motion.p>
          </motion.div>

          {/* Animated Countdown */}
          <motion.div variants={itemVariants} className="mb-8 sm:mb-10">
            <CountdownTimer targetDate={launchDate.toISOString()} />
          </motion.div>

          {/* Team Section */}
          <motion.div variants={itemVariants} className="mb-6 sm:mb-8">
            <TeamSection />
          </motion.div>

          {/* Animated Footer */}
          <motion.div variants={itemVariants}>
            <motion.p
              className="text-gray-500 text-xs sm:text-sm px-4 py-2"
              whileHover={{
                color: "#9ca3af",
                transition: { duration: 0.2 },
              }}
            >
              © 2025 GydeXP. All rights reserved.
            </motion.p>
          </motion.div>
        </motion.div>
      </main>

      <Toaster />
    </div>
  )
}
