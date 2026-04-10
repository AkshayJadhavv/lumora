"use client"

import { useEffect, useRef } from "react"
import Link from "next/link"
import { LayoutGroup, motion } from "framer-motion"
import { TextRotate } from "@/components/ui/text-rotate"
import Floating, { FloatingElement } from "@/components/ui/parallax-floating"

const floatingImages = [
  {
    url: "https://images.unsplash.com/photo-1512295767273-ac109ac3acfa?w=200&auto=format&fit=crop&q=80",
    alt: "Branding concept",
    depth: 0.5,
    className: "top-[15%] left-[2%] md:top-[25%] md:left-[5%]",
    rotation: "-rotate-[3deg]",
    size: "w-16 h-12 sm:w-24 sm:h-16 md:w-28 md:h-20 lg:w-32 lg:h-24",
  },
  {
    url: "https://images.unsplash.com/photo-1587440871875-191322ee64b0?w=200&auto=format&fit=crop&q=80",
    alt: "Web design",
    depth: 1,
    className: "top-[0%] left-[8%] md:top-[6%] md:left-[11%]",
    rotation: "-rotate-12",
    size: "w-40 h-28 sm:w-48 sm:h-36 md:w-56 md:h-44 lg:w-60 lg:h-48",
  },
  {
    url: "https://images.unsplash.com/photo-1575995872537-3793d29d972c?w=200&auto=format&fit=crop&q=80",
    alt: "Illustration",
    depth: 4,
    className: "top-[90%] left-[6%] md:top-[80%] md:left-[8%]",
    rotation: "-rotate-[4deg]",
    size: "w-40 h-40 sm:w-48 sm:h-48 md:w-60 md:h-60 lg:w-64 lg:h-64",
  },
  {
    url: "https://images.unsplash.com/photo-1581291518633-83b4ebd1d83e?w=200&auto=format&fit=crop&q=80",
    alt: "UI/UX design",
    depth: 2,
    className: "top-[0%] left-[87%] md:top-[2%] md:left-[83%]",
    rotation: "rotate-[6deg]",
    size: "w-40 h-36 sm:w-48 sm:h-44 md:w-60 md:h-52 lg:w-64 lg:h-56",
  },
  {
    url: "https://images.unsplash.com/photo-1558591710-4b4a1ae0f04d?w=200&auto=format&fit=crop&q=80",
    alt: "Motion design",
    depth: 1,
    className: "top-[78%] left-[83%] md:top-[68%] md:left-[83%]",
    rotation: "rotate-[19deg]",
    size: "w-44 h-44 sm:w-64 sm:h-64 md:w-72 md:h-72 lg:w-80 lg:h-80",
  },
]

export default function HeroSection() {
  return (
    <section className="relative flex h-screen w-full flex-col items-center justify-center overflow-hidden bg-gradient-to-b from-white via-gray-50 to-white md:overflow-visible">
      {/* Floating Images Background */}
      <Floating sensitivity={-0.5} className="h-full">
        {floatingImages.map((img, index) => (
          <FloatingElement
            key={index}
            depth={img.depth}
            className={img.className}
          >
            <motion.img
              src={img.url}
              alt={img.alt}
              className={`${img.size} ${img.rotation} cursor-pointer rounded-xl object-cover shadow-2xl transition-transform duration-200 hover:scale-105`}
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 + index * 0.2 }}
            />
          </FloatingElement>
        ))}
      </Floating>

      {/* Hero Content */}
      <div className="z-50 flex w-[250px] flex-col items-center justify-center px-4 sm:w-[300px] md:w-[500px] lg:w-[700px] pointer-events-auto">
        <motion.h1
          className="flex w-full flex-col items-center justify-center whitespace-pre text-center text-3xl leading-tight tracking-tight sm:text-5xl md:text-7xl lg:text-8xl space-y-1 md:space-y-4"
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.2, ease: "easeOut", delay: 0.3 }}
        >
          <span className="text-gray-900">Make your</span>
          <LayoutGroup>
            <motion.span layout className="flex whitespace-pre">
              <motion.span
                layout
                className="flex whitespace-pre text-gray-900"
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
              >
                website{" "}
              </motion.span>
              <TextRotate
                texts={[
                  "beautiful",
                  "creative",
                  "unique",
                  "modern",
                  "innovative",
                  "stunning",
                  "bold",
                  "elegant",
                  "smart",
                ]}
                mainClassName="overflow-hidden pr-3 text-gray-900 py-0 pb-2 md:pb-4 rounded-xl"
                staggerDuration={0.03}
                staggerFrom="last"
                rotationInterval={3000}
                transition={{ type: "spring", damping: 30, stiffness: 400 }}
              />
            </motion.span>
          </LayoutGroup>
        </motion.h1>

        <motion.p
          className="pt-4 text-center text-sm text-gray-600 sm:text-lg md:text-xl lg:text-2xl sm:pt-8 md:pt-10 lg:pt-12"
          animate={{ opacity: 1, y: 0 }}
          initial={{ opacity: 0, y: 20 }}
          transition={{ duration: 0.2, ease: "easeOut", delay: 0.5 }}
        >
          We turn bold ideas into impactful brand experiences that inspire
          audiences, evoke emotion, and deliver measurable results.
        </motion.p>

        <div className="mt-10 flex flex-row items-center justify-center space-x-4 text-xs sm:mt-16 md:mt-20 lg:mt-20">
          <motion.button
            className="z-20 rounded-full bg-gray-900 px-4 py-2 font-semibold tracking-tight text-white shadow-2xl sm:px-5 sm:py-2.5 md:px-6 md:py-3 lg:px-8 lg:py-3 sm:text-base md:text-lg lg:text-xl"
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
              delay: 0.7,
              scale: { duration: 0.2 },
            }}
            whileHover={{
              scale: 1.05,
              transition: { type: "spring", damping: 30, stiffness: 400 },
            }}
          >
            <Link href="/work">
              Launch Project <span className="ml-1 font-serif">→</span>
            </Link>
          </motion.button>
          <motion.button
            className="z-20 rounded-full border border-gray-300 bg-white px-4 py-2 font-semibold tracking-tight text-gray-900 shadow-2xl sm:px-5 sm:py-2.5 md:px-6 md:py-3 lg:px-8 lg:py-3 sm:text-base md:text-lg lg:text-xl"
            animate={{ opacity: 1, y: 0 }}
            initial={{ opacity: 0, y: 20 }}
            transition={{
              duration: 0.2,
              ease: "easeOut",
              delay: 0.7,
              scale: { duration: 0.2 },
            }}
            whileHover={{
              scale: 1.05,
              transition: { type: "spring", damping: 30, stiffness: 400 },
            }}
          >
            <Link href="/contact">
              Get in Touch
            </Link>
          </motion.button>
        </div>
      </div>
    </section>
  )
}