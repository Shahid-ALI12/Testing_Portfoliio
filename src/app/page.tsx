'use client'

import { useEffect, useRef, useState } from 'react'
import { Instagram } from 'lucide-react'

// Floating cloud component with animation
function FloatingCloud({ delay, duration, top, scale }: { delay: number; duration: number; top: string; scale: number }) {
  return (
    <div
      className="absolute cloud-float"
      style={{
        top,
        left: '-20%',
        animationDelay: `${delay}s`,
        animationDuration: `${duration}s`,
        transform: `scale(${scale})`,
      }}
    >
      <svg width="200" height="100" viewBox="0 0 200 100" fill="white" fillOpacity="0.9">
        <ellipse cx="70" cy="60" rx="50" ry="30" />
        <ellipse cx="110" cy="55" rx="45" ry="35" />
        <ellipse cx="140" cy="65" rx="40" ry="25" />
        <ellipse cx="90" cy="45" rx="35" ry="25" />
      </svg>
    </div>
  )
}

// Typing effect for code
function TypingCode() {
  const [displayedLines, setDisplayedLines] = useState(0)
  const codeLines = [
    '.btn {',
    '  position: absolute;',
    '  bottom: 30px;',
    '  right: 0px;',
    '  transform: translateX(-50%);',
    '  border: 1px solid white;',
    '  border-radius: 5px;',
    '  font-size: 0.9rem;',
    '  padding: 0.5rem 0.7em;',
    '  background: transparent;',
    '  color: #F9B31C;',
    '}',
  ]

  useEffect(() => {
    if (displayedLines < codeLines.length) {
      const timer = setTimeout(() => setDisplayedLines(prev => prev + 1), 200)
      return () => clearTimeout(timer)
    }
  }, [displayedLines, codeLines.length])

  const getSyntaxColor = (line: string, index: number) => {
    if (index === 0 || index === codeLines.length - 1) return '#f92672'
    if (line.includes('position') || line.includes('bottom') || line.includes('right') ||
        line.includes('transform') || line.includes('border-radius') || line.includes('font-size') ||
        line.includes('padding') || line.includes('background') || line.includes('color') ||
        line.includes('border:'))
      return '#66d9ef'
    if (line.includes('absolute') || line.includes('30px') || line.includes('0px') ||
        line.includes('5px') || line.includes('0.9rem') || line.includes('0.5rem') ||
        line.includes('0.7em') || line.includes('translateX'))
      return '#a6e22e'
    if (line.includes('transparent') || line.includes('solid'))
      return '#a6e22e'
    if (line.includes('white') || line.includes('#F9B31C'))
      return '#F9B31C'
    return '#f8f8f2'
  }

  return (
    <div className="font-mono text-sm leading-6">
      {codeLines.slice(0, displayedLines).map((line, i) => (
        <div key={i} style={{ color: getSyntaxColor(line, i) }}>
          {line}
        </div>
      ))}
      {displayedLines < codeLines.length && (
        <span className="inline-block w-2 h-5 bg-[#F9B31C] animate-pulse" />
      )}
    </div>
  )
}

// Project label component that appears on the image
function ProjectLabel({ text, top, left, delay }: { text: string; top: string; left: string; delay: number }) {
  const [visible, setVisible] = useState(false)

  useEffect(() => {
    const timer = setTimeout(() => setVisible(true), delay)
    return () => clearTimeout(timer)
  }, [delay])

  return (
    <div
      className={`absolute transition-all duration-700 ${visible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'}`}
      style={{ top, left }}
    >
      <span className="bg-black/60 backdrop-blur-sm text-white text-xs md:text-sm px-3 py-1.5 rounded-full border border-white/20 hover:bg-[#F9B31C]/80 hover:border-[#F9B31C] transition-all duration-300 cursor-pointer">
        {text}
      </span>
    </div>
  )
}

export default function Home() {
  const [scrollY, setScrollY] = useState(0)
  const [mounted, setMounted] = useState(false)
  const mainRef = useRef<HTMLDivElement>(null)

  // Set mounted on initial render (before paint)
  if (typeof window !== 'undefined' && !mounted) {
    // This will be set synchronously during first render
    queueMicrotask(() => setMounted(true))
  }

  useEffect(() => {
    const handleScroll = () => setScrollY(window.scrollY)
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const projects = [
    { text: 'Regular Gulp', top: '15%', left: '20%', delay: 500 },
    { text: 'State.js', top: '25%', left: '65%', delay: 700 },
    { text: 'change-host', top: '40%', left: '15%', delay: 900 },
    { text: 'Vaccine Slots', top: '50%', left: '70%', delay: 1100 },
    { text: 'Discord Bot', top: '35%', left: '45%', delay: 1300 },
    { text: 'Chat bot', top: '60%', left: '30%', delay: 1500 },
    { text: 'Word Game', top: '70%', left: '60%', delay: 1700 },
    { text: 'D.J Gig', top: '80%', left: '25%', delay: 1900 },
  ]

  return (
    <div ref={mainRef} className="min-h-screen bg-black text-white overflow-x-hidden">
      {/* Header Section */}
      <header className="w-full px-6 md:px-12 py-6 flex items-center justify-between">
        <div className="flex items-center gap-2">
          <h1 className="text-3xl md:text-5xl font-bold">
            <span className="text-[#FFD700]">Portfolio</span>
            <span className="text-white"> for 1 million</span>
          </h1>
        </div>
        <a
          href="https://instagram.com"
          target="_blank"
          rel="noopener noreferrer"
          className="p-2 rounded-full border border-white/20 hover:border-[#E1306C] hover:bg-[#E1306C]/10 transition-all duration-300 group"
        >
          <Instagram className="w-6 h-6 text-white group-hover:text-[#E1306C] transition-colors duration-300" />
        </a>
      </header>

      {/* Cloud Animation Section - Blue Sky */}
      <section className="relative w-full h-[50vh] md:h-[60vh] bg-gradient-to-b from-[#4a90d9] via-[#3498db] to-[#87CEEB] overflow-hidden rounded-t-3xl mx-0 border-t-4 border-[#3498db]">
        {/* Clouds floating */}
        <FloatingCloud delay={0} duration={25} top="10%" scale={1} />
        <FloatingCloud delay={5} duration={30} top="30%" scale={0.7} />
        <FloatingCloud delay={10} duration={20} top="50%" scale={0.85} />
        <FloatingCloud delay={15} duration={35} top="20%" scale={0.6} />
        <FloatingCloud delay={3} duration={28} top="60%" scale={0.9} />

        {/* Overlay text on sky */}
        <div className="absolute top-4 right-6 text-right">
          <p className="text-white font-semibold text-lg md:text-xl drop-shadow-lg">@ANIMMASTER_STUDIO</p>
          <p className="text-white/80 text-sm md:text-base drop-shadow-md mt-1">Tramusz &bull; Bando (sped up)</p>
        </div>

        {/* Center animated element */}
        <div
          className="absolute inset-0 flex items-center justify-center"
          style={{ transform: `translateY(${scrollY * 0.1}px)` }}
        >
          <div className="text-center">
            <div className="relative">
              {/* Animated circle */}
              <div className="w-32 h-32 md:w-48 md:h-48 rounded-full border-4 border-white/30 animate-pulse-slow flex items-center justify-center mx-auto">
                <div className="w-24 h-24 md:w-36 md:h-36 rounded-full border-2 border-white/20 animate-spin-slow flex items-center justify-center">
                  <div className="w-16 h-16 md:w-24 md:h-24 rounded-full bg-white/10 backdrop-blur-sm" />
                </div>
              </div>
              {/* Floating particles */}
              <div className="absolute -top-2 -right-2 w-3 h-3 bg-white/40 rounded-full animate-bounce" style={{ animationDelay: '0s' }} />
              <div className="absolute -bottom-1 -left-3 w-2 h-2 bg-[#FFD700]/60 rounded-full animate-bounce" style={{ animationDelay: '0.5s' }} />
              <div className="absolute top-1/2 -right-6 w-2 h-2 bg-white/30 rounded-full animate-bounce" style={{ animationDelay: '1s' }} />
            </div>
          </div>
        </div>
      </section>

      {/* Experience Section with Project Labels */}
      <section className="relative w-full bg-black py-8">
        {/* Experience bar */}
        <div className="w-full bg-gradient-to-r from-[#F9B31C] via-[#FFD700] to-[#F9B31C] py-3 text-center">
          <span className="text-black font-bold text-lg md:text-xl tracking-widest">EXPERIENCE</span>
        </div>

        {/* Project showcase image area */}
        <div className="relative w-full h-[60vh] md:h-[70vh] mx-0 overflow-hidden">
          {/* Background image with project labels */}
          <div className="absolute inset-0 bg-gradient-to-br from-[#1a1a2e] via-[#16213e] to-[#0f3460]">
            {/* Grid pattern overlay */}
            <div className="absolute inset-0 opacity-10"
              style={{
                backgroundImage: 'radial-gradient(circle, white 1px, transparent 1px)',
                backgroundSize: '30px 30px'
              }}
            />
            {/* Animated gradient */}
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent" />
          </div>

          {/* Social handle on the image */}
          <div className="absolute top-4 right-6 z-10">
            <p className="text-white font-semibold text-base md:text-lg">@ANIMMASTER_STUDIO</p>
          </div>

          {/* Work and Education text */}
          <div className="absolute top-6 left-6 z-10">
            <h2 className="text-white font-bold text-2xl md:text-3xl drop-shadow-lg">WORK AND EDUCATION</h2>
          </div>

          {/* Project labels scattered on image */}
          {projects.map((project, i) => (
            <ProjectLabel
              key={i}
              text={project.text}
              top={project.top}
              left={project.left}
              delay={project.delay}
            />
          ))}

          {/* Navigation bar at bottom */}
          <div className="absolute bottom-0 left-0 right-0 bg-black/60 backdrop-blur-sm py-3 px-6">
            <div className="flex items-center justify-center gap-4 md:gap-8 flex-wrap">
              {['UNIVERSITY', 'SOFTWARE', 'PROJECTS', 'INTERNSHIP', 'RESUME'].map((item) => (
                <span
                  key={item}
                  className="text-white/80 text-xs md:text-sm font-medium tracking-wider hover:text-[#F9B31C] cursor-pointer transition-colors duration-300"
                >
                  {item}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>

      {/* Subscribe Section */}
      <section className="w-full py-12 text-center bg-black">
        <p className="text-white text-lg md:text-2xl font-light max-w-2xl mx-auto px-6 leading-relaxed">
          Maybe we won&apos;t see each other again.{' '}
          <span className="text-[#F9B31C] font-semibold">Subscribe</span>{' '}
          so you don&apos;t lose me
        </p>
      </section>

      {/* Code Snippet Section */}
      <section className="w-full px-4 md:px-12 pb-12">
        <div className="bg-[#1e1e1e] rounded-xl overflow-hidden border border-white/10 max-w-4xl mx-auto">
          {/* Code editor top bar */}
          <div className="flex items-center justify-between px-4 py-3 bg-[#2d2d2d] border-b border-white/10">
            <div className="flex items-center gap-2">
              <div className="w-3 h-3 rounded-full bg-[#ff5f56]" />
              <div className="w-3 h-3 rounded-full bg-[#ffbd2e]" />
              <div className="w-3 h-3 rounded-full bg-[#27c93f]" />
            </div>
            <div className="flex items-center gap-2">
              <span className="text-white/50 text-xs">Comm &quot;cloud&quot; for code</span>
            </div>
            <div className="w-16" /> {/* Spacer for alignment */}
          </div>

          {/* Code content */}
          <div className="p-6 md:p-8">
            {mounted ? <TypingCode /> : (
              <div className="font-mono text-sm leading-6">
                <div style={{ color: '#f92672' }}>.btn {'{'}</div>
                <div style={{ color: '#66d9ef' }}>  position: <span style={{ color: '#a6e22e' }}>absolute</span>;</div>
                <div style={{ color: '#66d9ef' }}>  bottom: <span style={{ color: '#a6e22e' }}>30px</span>;</div>
                <div style={{ color: '#66d9ef' }}>  right: <span style={{ color: '#a6e22e' }}>0px</span>;</div>
                <div style={{ color: '#66d9ef' }}>  transform: <span style={{ color: '#a6e22e' }}>translateX(-50%)</span>;</div>
                <div style={{ color: '#66d9ef' }}>  border: <span style={{ color: '#a6e22e' }}>1px solid white</span>;</div>
                <div style={{ color: '#66d9ef' }}>  border-radius: <span style={{ color: '#a6e22e' }}>5px</span>;</div>
                <div style={{ color: '#66d9ef' }}>  font-size: <span style={{ color: '#a6e22e' }}>0.9rem</span>;</div>
                <div style={{ color: '#66d9ef' }}>  padding: <span style={{ color: '#a6e22e' }}>0.5rem 0.7em</span>;</div>
                <div style={{ color: '#66d9ef' }}>  background: <span style={{ color: '#a6e22e' }}>transparent</span>;</div>
                <div style={{ color: '#66d9ef' }}>  color: <span style={{ color: '#F9B31C' }}>#F9B31C</span>;</div>
                <div style={{ color: '#f92672' }}>{'}'}</div>
              </div>
            )}
          </div>
        </div>

        {/* @ANIMMASTER_STUDIO label */}
        <div className="flex items-center justify-center gap-3 mt-6">
          <Instagram className="w-5 h-5 text-[#E1306C]" />
          <span className="text-white/60 text-sm">@ANIMMASTER_STUDIO</span>
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full py-6 bg-[#0a0a0a] border-t border-white/10 text-center">
        <p className="text-white/40 text-sm">
          Made with <span className="text-[#F9B31C]">&hearts;</span> | Portfolio for 1 million
        </p>
      </footer>
    </div>
  )
}
