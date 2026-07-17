import React from "react";
import Image from "next/image";
import ProfileImage from "@/asset/photo_2026-07-17_21-55-30.png";

export default function Hero(): JSX.Element {
  return (
    <section className="min-h-screen w-full flex items-center px-4 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-12 sm:py-16 md:py-20 lg:py-24 xl:py-28 bg-white text-black font-sans antialiased">
      <div className="max-w-7xl xl:max-w-[1400px] mx-auto w-full">
        
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 md:gap-8 xl:gap-12 2xl:gap-16 items-center">
          
          {/* LEFT COLUMN */}
          <div className="order-2 lg:order-1 lg:col-span-5 xl:col-span-5 flex flex-col justify-center text-left">
            <div className="mb-2 md:mb-3">
              <span className="inline-block px-3 sm:px-4 py-1 sm:py-1.5 bg-[#FFFCE1] text-[10px] sm:text-xs font-medium tracking-[0.15em] sm:tracking-wider uppercase rounded-full">
                Available for Work
              </span>
            </div>
            
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-black tracking-tight leading-[0.95] sm:leading-[0.9] mb-1 sm:mb-2">
              Full Stack
            </h1>
            <h1 className="text-4xl sm:text-5xl md:text-6xl lg:text-7xl xl:text-8xl font-light italic tracking-tight leading-[0.95] sm:leading-[0.9] mb-3 sm:mb-4">
              Developer
            </h1>
            
            <p className="text-neutral-500 text-sm sm:text-base md:text-lg leading-relaxed max-w-xs sm:max-w-sm md:max-w-md mb-6 sm:mb-8">
              Building powerful, scalable applications with modern tech — 
              where performance meets beautiful design.
            </p>
            
            <div className="flex flex-wrap gap-3 sm:gap-4">
              <button className="group inline-flex items-center gap-2 sm:gap-3 bg-black text-white px-6 sm:px-8 py-3 sm:py-3.5 rounded-full hover:bg-neutral-800 transition-all duration-300 shadow-lg hover:shadow-xl">
                <span className="text-xs sm:text-sm font-medium tracking-wide">Hire Me</span>
                <span className="w-6 h-6 sm:w-8 sm:h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:translate-x-1 transition-transform text-sm sm:text-base">
                  →
                </span>
              </button>
              <button className="inline-flex items-center gap-2 border-2 border-black px-6 sm:px-8 py-3 sm:py-3.5 rounded-full hover:bg-black hover:text-white transition-all duration-300">
                <span className="text-xs sm:text-sm font-medium tracking-wide">View Work</span>
              </button>
            </div>
            
            {/* Social Links */}
            <div className="flex gap-4 sm:gap-6 mt-6 sm:mt-8">
              <a href="#" className="text-neutral-400 hover:text-black transition-colors text-xs sm:text-sm font-medium">
                GitHub
              </a>
              <a href="#" className="text-neutral-400 hover:text-black transition-colors text-xs sm:text-sm font-medium">
                LinkedIn
              </a>
              <a href="#" className="text-neutral-400 hover:text-black transition-colors text-xs sm:text-sm font-medium">
                Twitter
              </a>
            </div>
          </div>

          {/* CENTER COLUMN - Image with Fixed Positioning */}
          <div className="order-1 lg:order-2 lg:col-span-4 xl:col-span-4 flex justify-center items-center">
            <div className="relative w-full max-w-[320px] sm:max-w-[380px] md:max-w-[420px] lg:max-w-[440px] xl:max-w-[480px] 2xl:max-w-[520px] h-[380px] sm:h-[440px] md:h-[500px] lg:h-[560px] xl:h-[620px] 2xl:h-[680px]">
              
              {/* Main Background Shape - Adjusted to fit image better */}
              <div 
                className="absolute inset-x-[-8%] top-0 bottom-[25%] rounded-t-full"
                style={{
                  background: "linear-gradient(180deg, #FFFCE1 0%, #F5F0E0 100%)",
                  border: "2px solid #E8E3D0",
                  boxShadow: "0 20px 60px rgba(0,0,0,0.06)",
                  borderRadius: "50% 50% 0 0 / 70% 70% 0 0",
                }}
              />
              
              {/* Secondary Shape - Adjusted */}
              <div 
                className="absolute inset-x-[-12%] top-[-2%] bottom-[40%] rounded-t-full"
                style={{
                  background: "linear-gradient(180deg, #F0EBDA 0%, #E8E3D0 100%)",
                  opacity: 0.3,
                  borderRadius: "50% 50% 0 0 / 75% 75% 0 0",
                }}
              />
              
              {/* Image Container - Centered with proper fit */}
              <div className="relative w-full h-[85%] sm:h-[88%] md:h-[90%] bottom-0 absolute z-10">
                <Image
                  src={ProfileImage}
                  alt="Developer Profile Portrait"
                  fill
                  priority
                  sizes="(max-width: 640px) 90vw, (max-width: 768px) 80vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                  className="object-contain object-bottom select-none pointer-events-none"
                  style={{
                    objectPosition: 'center bottom 5%',
                  }}
                />
              </div>
              
              {/* Floating Badge */}
              <div className="absolute -bottom-2 sm:-bottom-3 md:-bottom-4 -right-2 sm:-right-3 md:-right-4 bg-white rounded-xl sm:rounded-2xl shadow-lg sm:shadow-xl px-3 sm:px-4 md:px-5 py-1.5 sm:py-2 md:py-3 z-20 border border-neutral-100">
                <div className="flex items-center gap-1.5 sm:gap-2">
                  <span className="w-1.5 sm:w-2 md:w-2.5 h-1.5 sm:h-2 md:h-2.5 bg-green-500 rounded-full animate-pulse" />
                  <span className="text-[9px] sm:text-[10px] md:text-xs font-medium text-neutral-700 whitespace-nowrap">
                    Open to work
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* RIGHT COLUMN - Stats */}
          <div className="order-3 lg:order-3 lg:col-span-3 xl:col-span-3 flex flex-col justify-center">
            <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-1 gap-4 sm:gap-6 lg:gap-8 xl:gap-10">
              
              <div className="group cursor-pointer">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight group-hover:scale-105 transition-transform origin-left">
                  1+
                </h2>
                <p className="text-neutral-400 text-[8px] sm:text-[10px] md:text-xs uppercase tracking-[0.1em] sm:tracking-[0.15em] font-medium mt-0.5 sm:mt-1">
                  Years Experience
                </p>
              </div>

              <div className="group cursor-pointer">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight group-hover:scale-105 transition-transform origin-left">
                  12+
                </h2>
                <p className="text-neutral-400 text-[8px] sm:text-[10px] md:text-xs uppercase tracking-[0.1em] sm:tracking-[0.15em] font-medium mt-0.5 sm:mt-1">
                  Projects Completed
                </p>
              </div>

              <div className="group cursor-pointer">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight group-hover:scale-105 transition-transform origin-left">
                  100%
                </h2>
                <p className="text-neutral-400 text-[8px] sm:text-[10px] md:text-xs uppercase tracking-[0.1em] sm:tracking-[0.15em] font-medium mt-0.5 sm:mt-1">
                  Passion for Learning
                </p>
              </div>

              <div className="group cursor-pointer">
                <h2 className="text-2xl sm:text-3xl md:text-4xl lg:text-5xl xl:text-6xl font-bold tracking-tight group-hover:scale-105 transition-transform origin-left">
                  Open
                </h2>
                <p className="text-neutral-400 text-[8px] sm:text-[10px] md:text-xs uppercase tracking-[0.1em] sm:tracking-[0.15em] font-medium mt-0.5 sm:mt-1">
                  Internship & Freelance
                </p>
              </div>

            </div>
          </div>

        </div>

        {/* Bottom Tech Tags */}
        <div className="flex flex-wrap justify-center gap-1.5 sm:gap-2 md:gap-2.5 mt-8 sm:mt-12 md:mt-16 lg:mt-20 pt-4 sm:pt-6 md:pt-8 border-t border-neutral-100">
          {['React', 'Next.js', 'TypeScript', 'Spring Boot', 'Node.js', 'MySQL', 'Docker', 'Tailwind'].map((tech) => (
            <span 
              key={tech}
              className="text-[9px] sm:text-[10px] md:text-xs text-neutral-500 bg-neutral-50 px-2 sm:px-3 md:px-4 py-1 sm:py-1.5 md:py-2 rounded-full hover:bg-[#111111] hover:text-white hover:scale-105 transition-all duration-300 cursor-default font-medium"
            >
              {tech}
            </span>
          ))}
        </div>

      </div>
    </section>
  );
}