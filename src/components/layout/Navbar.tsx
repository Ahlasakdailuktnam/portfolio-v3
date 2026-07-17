// components/Navbar.tsx
'use client'

import { useState, useEffect } from 'react'
import Link from 'next/link'

const Navbar = () => {
  const [isScrolled, setIsScrolled] = useState(false)
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false)

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 10)
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav 
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        isScrolled ? 'bg-[#F9F8F5]/95 backdrop-blur-sm border-b border-[#E5E7EB]' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-6 lg:px-8">
        <div className="flex justify-between items-center h-20">
          {/* Logo */}
          <Link href="/" className="text-xl font-light tracking-wider text-[#111111]">
            AD.
          </Link>

          {/* Desktop Navigation */}
          <div className="hidden md:flex items-center gap-10">
            <Link href="#work" className="text-sm text-[#6B7280] hover:text-[#111111] transition-colors">
              Work
            </Link>
            <Link href="#skills" className="text-sm text-[#6B7280] hover:text-[#111111] transition-colors">
              Skills
            </Link>
            <Link href="#experience" className="text-sm text-[#6B7280] hover:text-[#111111] transition-colors">
              Experience
            </Link>
            <Link 
              href="#contact" 
              className="px-6 py-2.5 bg-[#111111] text-white rounded-full hover:bg-[#333333] transition-colors text-sm"
            >
              Let's Talk
            </Link>
          </div>

          {/* Mobile Menu Button */}
          <button 
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
            className="md:hidden text-[#111111]"
            aria-label="Toggle menu"
          >
            <svg className="w-6 h-6" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          </button>
        </div>

        {/* Mobile Menu */}
        {isMobileMenuOpen && (
          <div className="md:hidden py-6 border-t border-[#E5E7EB]">
            <div className="flex flex-col gap-6">
              <Link href="#work" className="text-[#111111] text-lg">Work</Link>
              <Link href="#skills" className="text-[#111111] text-lg">Skills</Link>
              <Link href="#experience" className="text-[#111111] text-lg">Experience</Link>
              <Link href="#contact" className="text-white bg-[#111111] px-6 py-3 rounded-full text-center text-lg">
                Let's Talk
              </Link>
            </div>
          </div>
        )}
      </div>
    </nav>
  )
}

export default Navbar