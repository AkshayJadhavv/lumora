'use client'

import { useEffect, useRef, useState } from 'react'
import Image from 'next/image'
import Link from 'next/link'

// Counter animation for years of experience
function Counter({ target }: { target: number }) {
  const [count, setCount] = useState(0)
  const [isVisible, setIsVisible] = useState(false)
  const ref = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setIsVisible(true)
          observer.disconnect()
        }
      },
      { threshold: 0.1 }
    )

    if (ref.current) {
      observer.observe(ref.current)
    }

    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!isVisible) return

    let start = 0
    const duration = 2000
    const increment = target / (duration / 16)

    const timer = setInterval(() => {
      start += increment
      if (start >= target) {
        setCount(target)
        clearInterval(timer)
      } else {
        setCount(Math.floor(start))
      }
    }, 16)

    return () => clearInterval(timer)
  }, [isVisible, target])

  return (
    <div ref={ref} className="flex">
      <span className="text-6xl md:text-7xl font-bold text-white">{count}</span>
      <span className="text-4xl md:text-5xl font-bold text-gray-400 ml-1">+</span>
    </div>
  )
}

export default function ProcessSection() {
  const [activeRow, setActiveRow] = useState(0)

  const serviceCards = [
    {
      image: "https://cdn.prod.website-files.com/69736553bfc15a4512ac8e82/69736553bfc15a4512ac916f_idotive-service-image-one.webp",
      title: "Collaborative partnership",
      description: "We partner with you every step of the way, combining your vision with our creative expertise to craft impactful meaningful brand experiences.",
      row: "first"
    },
    {
      image: "https://cdn.prod.website-files.com/69736553bfc15a4512ac8e82/69736553bfc15a4512ac916e_idotive-service-image-two.webp",
      title: "Results-driven design",
      description: "We create performance-driven designs that go beyond visuals. Every pixel and creative idea is shaped by insight, strategy, and results you can measure.",
      row: "second"
    },
    {
      image: "https://cdn.prod.website-files.com/69736553bfc15a4512ac8e82/69736553bfc15a4512ac916c_idotive-service-image.webp",
      title: "Strategic creativity",
      description: "We turn creative ideas into strategic outcomes combining insight, innovation, and design to make your brand both memorable and meaningful.",
      row: "third"
    }
  ]

  return (
    <div className="w-full bg-[#0a0a0a]">
      <div className="overflow-hidden">
        <div className="max-w-[1400px] mx-auto px-6 md:px-10">
          
          {/* Main Overview Section - Exactly as original */}
          <div className="flex flex-col lg:flex-row justify-between gap-12 lg:gap-16 py-20">
            
            {/* Left Column */}
            <div className="lg:w-1/2">
              <h2 className="text-4xl md:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
                Every step carefully crafted to push your brand forward with purpose
              </h2>
              
              <div className="mt-8">
                <p className="text-gray-400 text-lg leading-relaxed mb-8">
                  We design meaningful brand experiences that inspire connection and drive growth. Through creativity and strategy, we help brands stand out, engage their audience, and move confidently toward the future.
                </p>
                
                <Link
                  href="/about"
                  className="group inline-flex items-center gap-2 px-8 py-4 rounded-full bg-white text-black font-medium hover:bg-gray-200 transition-all duration-300 overflow-hidden relative"
                >
                  <span className="relative z-10">View Our Method</span>
                  <svg className="w-4 h-4 relative z-10 transition-transform group-hover:translate-x-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 5l7 7-7 7" />
                  </svg>
                </Link>
              </div>

              {/* Happy Clients Section - Exactly as original */}
              <div className="flex items-center gap-6 mt-12">
                <div className="flex -space-x-3">
                  <div className="w-12 h-12 rounded-full bg-gray-700 border-2 border-black overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-white text-sm font-semibold">JD</div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gray-700 border-2 border-black overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-white text-sm font-semibold">MK</div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gray-700 border-2 border-black overflow-hidden">
                    <div className="w-full h-full bg-gradient-to-br from-gray-600 to-gray-700 flex items-center justify-center text-white text-sm font-semibold">SR</div>
                  </div>
                  <div className="w-12 h-12 rounded-full bg-gray-800 border-2 border-black flex items-center justify-center text-gray-400 font-semibold">
                    +
                  </div>
                </div>
                <div>
                  <div className="flex items-center gap-2">
                    <span className="text-2xl font-bold text-white">4.9</span>
                    <div className="flex gap-0.5">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className="w-4 h-4 text-yellow-500 fill-current" viewBox="0 0 20 20">
                          <path d="M10 15l-5.878 3.09 1.123-6.545L.489 6.91l6.572-.955L10 0l2.939 5.955 6.572.955-4.756 4.635 1.123 6.545z" />
                        </svg>
                      ))}
                    </div>
                  </div>
                  <div className="text-gray-400 text-sm">Happy clients</div>
                </div>
              </div>
            </div>

            {/* Right Column - Image with counter overlay */}
            <div className="lg:w-1/2">
              <div className="relative">
                <Image
                  src="https://cdn.prod.website-files.com/69736553bfc15a4512ac8e82/69736553bfc15a4512ac916d_idotive-service-image-two.webp"
                  alt="Team collaborating"
                  width={800}
                  height={600}
                  className="w-full h-auto rounded-xl"
                />
                {/* Years of experience counter overlay */}
                <div className="absolute bottom-6 right-6 bg-black/80 backdrop-blur-sm rounded-xl p-4">
                  <div className="flex items-center gap-2">
                    <Counter target={1} />
                    <div className="text-gray-300 text-sm ml-2">Years of<br />experience</div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Service Cards Section - Exactly as original with alternating rows */}
          <div className="py-20">
            <h2 className="text-3xl md:text-4xl lg:text-5xl font-bold text-white text-center mb-16">
              Your vision, our creativity — a perfect partnership for success
            </h2>

            {/* Row 1 - Image Left, Text Right */}
            <div className="mb-8">
              <div className="bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="relative h-64 md:h-auto min-h-[300px] overflow-hidden">
                    <Image
                      src={serviceCards[0].image}
                      alt={serviceCards[0].title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">{serviceCards[0].title}</h3>
                    <p className="text-gray-400 leading-relaxed">{serviceCards[0].description}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Row 2 - Image Right, Text Left */}
            <div className="mb-8">
              <div className="bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="p-8 md:p-10 flex flex-col justify-center order-2 md:order-1">
                    <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">{serviceCards[1].title}</h3>
                    <p className="text-gray-400 leading-relaxed">{serviceCards[1].description}</p>
                  </div>
                  <div className="relative h-64 md:h-auto min-h-[300px] overflow-hidden order-1 md:order-2">
                    <Image
                      src={serviceCards[1].image}
                      alt={serviceCards[1].title}
                      fill
                      className="object-cover"
                    />
                  </div>
                </div>
              </div>
            </div>

            {/* Row 3 - Image Left, Text Right */}
            <div className="mb-8">
              <div className="bg-gray-900/50 rounded-2xl overflow-hidden border border-gray-800">
                <div className="grid grid-cols-1 md:grid-cols-2">
                  <div className="relative h-64 md:h-auto min-h-[300px] overflow-hidden">
                    <Image
                      src={serviceCards[2].image}
                      alt={serviceCards[2].title}
                      fill
                      className="object-cover"
                    />
                  </div>
                  <div className="p-8 md:p-10 flex flex-col justify-center">
                    <h3 className="text-2xl md:text-3xl font-semibold text-white mb-4">{serviceCards[2].title}</h3>
                    <p className="text-gray-400 leading-relaxed">{serviceCards[2].description}</p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}