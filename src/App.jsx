import { useState, useEffect, useRef, useCallback } from 'react'
import gsap from 'gsap'
import { ScrollTrigger } from 'gsap/ScrollTrigger'
import {
  ArrowRight, Zap, Video, Sparkles, Check, ChevronDown,
  Monitor, Cpu, Cloud, Eye, Box, Layers, Play, RotateCcw,
  Upload, Wand2, Image as ImageIcon, Menu, X, GripVertical,
  Home, Building2, Map
} from 'lucide-react'

gsap.registerPlugin(ScrollTrigger)

/* ════════════════════════════════════════════════════════
   NOISE OVERLAY — SVG feTurbulence texture
   ════════════════════════════════════════════════════════ */
function NoiseOverlay() {
  return (
    <div className="noise-overlay">
      <svg width="100%" height="100%">
        <filter id="noise">
          <feTurbulence type="fractalNoise" baseFrequency="0.65" numOctaves="3" stitchTiles="stitch" />
        </filter>
        <rect width="100%" height="100%" filter="url(#noise)" />
      </svg>
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   MAGNETIC BUTTON
   ════════════════════════════════════════════════════════ */
function MagneticButton({ children, className = '', variant = 'primary', href, onClick }) {
  const isPrimary = variant === 'primary'
  const base = isPrimary
    ? 'bg-clay text-cream hover:bg-charcoal'
    : 'bg-moss text-cream hover:bg-charcoal'

  const Tag = href ? 'a' : 'button'
  const props = href ? { href } : { onClick }

  return (
    <Tag
      {...props}
      className={`btn-magnetic inline-flex items-center gap-2 px-7 py-3.5 rounded-full font-heading font-semibold text-sm tracking-wide transition-colors duration-300 ${base} ${className}`}
    >
      <span className="btn-bg rounded-full" style={{ background: isPrimary ? '#1A1A1A' : '#CC5833' }} />
      <span className="relative z-10 flex items-center gap-2">{children}</span>
    </Tag>
  )
}

/* ════════════════════════════════════════════════════════
   NAVBAR — "The Floating Island"
   ════════════════════════════════════════════════════════ */
function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [mobileOpen, setMobileOpen] = useState(false)
  const navRef = useRef(null)

  useEffect(() => {
    const handleScroll = () => {
      setScrolled(window.scrollY > 80)
    }
    window.addEventListener('scroll', handleScroll, { passive: true })
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  const navLinks = [
    { label: 'Features', href: '#features' },
    { label: 'Process', href: '#protocol' },
    { label: 'Pricing', href: '#pricing' },
  ]

  return (
    <nav
      ref={navRef}
      className={`fixed top-4 left-1/2 -translate-x-1/2 z-50 transition-all duration-500 ease-out rounded-full px-6 py-3 flex items-center gap-6 ${
        scrolled
          ? 'bg-cream/60 backdrop-blur-xl border border-cream-dark/50 shadow-lg'
          : 'bg-transparent'
      }`}
    >
      <a href="#" className={`font-heading font-bold text-lg tracking-tight ${scrolled ? 'text-moss' : 'text-cream'}`}>
        Volexi
      </a>

      <div className="hidden md:flex items-center gap-5">
        {navLinks.map(link => (
          <a
            key={link.href}
            href={link.href}
            className={`link-lift font-body text-sm font-medium ${scrolled ? 'text-charcoal/70 hover:text-charcoal' : 'text-cream/80 hover:text-cream'} transition-colors`}
          >
            {link.label}
          </a>
        ))}
      </div>

      <MagneticButton className="hidden md:inline-flex text-xs px-5 py-2.5" variant="primary">
        Start Free Trial <ArrowRight size={14} />
      </MagneticButton>

      <button
        className={`md:hidden ${scrolled ? 'text-charcoal' : 'text-cream'}`}
        onClick={() => setMobileOpen(!mobileOpen)}
      >
        {mobileOpen ? <X size={20} /> : <Menu size={20} />}
      </button>

      {mobileOpen && (
        <div className="absolute top-full mt-2 left-0 right-0 bg-cream/95 backdrop-blur-xl rounded-2xl-plus p-6 border border-cream-dark/50 shadow-xl md:hidden">
          <div className="flex flex-col gap-4">
            {navLinks.map(link => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="font-body text-charcoal font-medium py-2"
              >
                {link.label}
              </a>
            ))}
            <MagneticButton className="w-full justify-center" variant="primary">
              Start Free Trial <ArrowRight size={14} />
            </MagneticButton>
          </div>
        </div>
      )}
    </nav>
  )
}

/* ════════════════════════════════════════════════════════
   HERO SECTION — "The Opening Shot"
   ════════════════════════════════════════════════════════ */
function Hero() {
  const heroRef = useRef(null)
  const contentRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ defaults: { ease: 'power3.out' } })
      tl.from('.hero-line-1', { y: 60, opacity: 0, duration: 1 })
        .from('.hero-line-2', { y: 60, opacity: 0, duration: 1 }, '-=0.7')
        .from('.hero-sub', { y: 30, opacity: 0, duration: 0.8 }, '-=0.5')
        .from('.hero-cta', { y: 30, opacity: 0, duration: 0.8 }, '-=0.4')
        .from('.hero-trust', { y: 20, opacity: 0, duration: 0.8 }, '-=0.3')
        .from('.hero-compat', { y: 20, opacity: 0, duration: 0.8 }, '-=0.3')
    }, heroRef)

    return () => ctx.revert()
  }, [])

  const compatLogos = ['SketchUp', 'Revit', 'Rhino', 'Archicad', 'Blender', '3ds Max']

  return (
    <section
      ref={heroRef}
      className="relative min-h-[100dvh] flex items-end overflow-hidden"
      style={{
        backgroundImage: `url(https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/13e11f8a-67d9-4433-9ee1-abc7a8a1885d.jpg)`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
      }}
    >
      <div className="absolute inset-0 bg-gradient-to-t from-charcoal via-charcoal/80 to-charcoal/30" />

      <div ref={contentRef} className="relative z-10 w-full max-w-7xl mx-auto px-6 pb-16 md:pb-24 pt-32">
        <div className="max-w-3xl">
          <h1 className="hero-line-1 font-heading font-bold text-cream text-4xl md:text-6xl lg:text-7xl leading-[1.05] tracking-tight">
            Rendering is the
          </h1>
          <h1 className="hero-line-2 font-drama italic text-clay-light text-5xl md:text-7xl lg:text-[5.5rem] leading-[1] mt-1">
            Instrument.
          </h1>

          <p className="hero-sub font-body text-cream/70 text-base md:text-lg mt-6 max-w-lg leading-relaxed">
            Turn your 3D models into stunning photorealistic visuals in seconds. 100% geometric accuracy. Zero GPU required. AI that understands architecture.
          </p>

          <div className="hero-cta mt-8 flex flex-wrap items-center gap-4">
            <MagneticButton variant="primary">
              Start 3 Free Renders <ArrowRight size={16} />
            </MagneticButton>
            <MagneticButton variant="secondary">
              <Play size={14} /> Watch Demo
            </MagneticButton>
          </div>

          <div className="hero-trust mt-10 flex items-center gap-3">
            <div className="flex -space-x-2">
              {[1, 2, 3, 4, 5].map(i => (
                <div key={i} className="w-8 h-8 rounded-full bg-moss border-2 border-cream/30 flex items-center justify-center">
                  <span className="text-cream text-xs font-bold">{String.fromCharCode(64 + i)}</span>
                </div>
              ))}
            </div>
            <p className="font-body text-cream/60 text-sm">
              Trusted by <span className="text-cream font-semibold">60,000+</span> architects & designers
            </p>
          </div>

          <div className="hero-compat mt-8 flex flex-wrap items-center gap-3">
            <span className="font-mono text-cream/40 text-xs uppercase tracking-widest">Works with:</span>
            {compatLogos.map(name => (
              <span key={name} className="font-mono text-cream/60 text-xs bg-cream/5 border border-cream/10 rounded-full px-3 py-1">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   FEATURE CARD 1 — "Diagnostic Shuffler"
   Ultra-Realistic Rendering
   ════════════════════════════════════════════════════════ */
function DiagnosticShuffler() {
  const [cards, setCards] = useState([
    { id: 1, label: '100% Geometry Accurate', icon: <Eye size={18} /> },
    { id: 2, label: 'Micro-Texture Detail', icon: <Layers size={18} /> },
    { id: 3, label: 'Realistic Lighting', icon: <Sparkles size={18} /> },
  ])

  useEffect(() => {
    const interval = setInterval(() => {
      setCards(prev => {
        const next = [...prev]
        next.unshift(next.pop())
        return next
      })
    }, 3000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-cream border border-cream-dark/50 rounded-2xl-plus p-6 md:p-8 shadow-sm h-full flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <Zap size={18} className="text-clay" />
        <span className="font-mono text-xs text-charcoal/50 uppercase tracking-widest">01</span>
      </div>
      <h3 className="font-heading font-bold text-charcoal text-xl mb-2">Ultra-Realistic Rendering</h3>
      <p className="font-body text-charcoal/60 text-sm mb-6 leading-relaxed">
        Preserves every detail of your 3D scene — geometry, materials, textures — with photorealistic AI enhancement.
      </p>
      <div className="relative flex-1 min-h-[180px]">
        {cards.map((card, index) => (
          <div
            key={card.id}
            className="absolute inset-x-0 transition-all duration-500"
            style={{
              transitionTimingFunction: 'cubic-bezier(0.34, 1.56, 0.64, 1)',
              top: `${index * 16}px`,
              zIndex: cards.length - index,
              opacity: 1 - index * 0.15,
              transform: `scale(${1 - index * 0.04})`,
            }}
          >
            <div className="bg-white rounded-xl border border-cream-dark/30 p-4 flex items-center gap-3 shadow-sm">
              <div className="w-9 h-9 rounded-lg bg-moss/10 flex items-center justify-center text-moss">
                {card.icon}
              </div>
              <span className="font-body text-sm font-medium text-charcoal">{card.label}</span>
              <div className="ml-auto w-2 h-2 rounded-full bg-clay pulse-dot" />
            </div>
          </div>
        ))}
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   FEATURE CARD 2 — "Telemetry Typewriter"
   Cinematic Flythrough Videos
   ════════════════════════════════════════════════════════ */
function TelemetryTypewriter() {
  const [lines, setLines] = useState([])
  const [currentText, setCurrentText] = useState('')
  const messages = useRef([
    'Initializing flythrough path...',
    'Camera trajectory: smooth-bezier',
    'Auto-stabilization: active',
    'Frame interpolation: 60fps',
    'Depth of field: cinematic',
    'Rendering walkthrough sequence...',
    'Light bounces: 8 passes',
    'Motion blur: enabled',
    'Export format: MP4 / 4K',
    'Scene analysis complete.',
  ])
  const msgIndex = useRef(0)
  const charIndex = useRef(0)

  useEffect(() => {
    const interval = setInterval(() => {
      const msg = messages.current[msgIndex.current]
      if (charIndex.current < msg.length) {
        setCurrentText(msg.slice(0, charIndex.current + 1))
        charIndex.current++
      } else {
        setLines(prev => {
          const next = [...prev, msg]
          return next.length > 5 ? next.slice(-5) : next
        })
        setCurrentText('')
        charIndex.current = 0
        msgIndex.current = (msgIndex.current + 1) % messages.current.length
      }
    }, 50)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-cream border border-cream-dark/50 rounded-2xl-plus p-6 md:p-8 shadow-sm h-full flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <Video size={18} className="text-clay" />
        <span className="font-mono text-xs text-charcoal/50 uppercase tracking-widest">02</span>
      </div>
      <h3 className="font-heading font-bold text-charcoal text-xl mb-2">Cinematic Flythrough Videos</h3>
      <p className="font-body text-charcoal/60 text-sm mb-6 leading-relaxed">
        Smooth camera paths, auto-stabilization, and cinematic depth of field — all generated from your 3D model.
      </p>
      <div className="flex-1 bg-charcoal rounded-xl p-4 font-mono text-xs overflow-hidden">
        <div className="flex items-center gap-2 mb-3">
          <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
          <span className="text-cream/40 uppercase tracking-widest text-[10px]">Live Feed</span>
        </div>
        <div className="space-y-1">
          {lines.map((line, i) => (
            <div key={i} className="text-cream/40">{`> ${line}`}</div>
          ))}
          {currentText && (
            <div className="text-cream/80">
              {`> ${currentText}`}
              <span className="cursor-blink text-clay ml-0.5">|</span>
            </div>
          )}
        </div>
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   FEATURE CARD 3 — "Cursor Protocol Scheduler"
   One-Click Render Enhancement
   ════════════════════════════════════════════════════════ */
function CursorScheduler() {
  const [activeDay, setActiveDay] = useState(null)
  const [cursorPos, setCursorPos] = useState({ x: 0, y: 0 })
  const [cursorVisible, setCursorVisible] = useState(false)
  const [saved, setSaved] = useState(false)
  const days = ['S', 'M', 'T', 'W', 'T', 'F', 'S']
  const gridRef = useRef(null)

  useEffect(() => {
    const runAnimation = () => {
      setCursorVisible(true)
      setSaved(false)
      setActiveDay(null)

      const targetDay = Math.floor(Math.random() * 7)

      setTimeout(() => setCursorPos({ x: 20 + targetDay * 38, y: 30 }), 300)
      setTimeout(() => {
        setActiveDay(targetDay)
      }, 800)
      setTimeout(() => setCursorPos({ x: 240, y: 80 }), 1400)
      setTimeout(() => {
        setSaved(true)
        setCursorVisible(false)
      }, 2000)
    }

    runAnimation()
    const interval = setInterval(runAnimation, 4000)
    return () => clearInterval(interval)
  }, [])

  return (
    <div className="bg-cream border border-cream-dark/50 rounded-2xl-plus p-6 md:p-8 shadow-sm h-full flex flex-col">
      <div className="flex items-center gap-2 mb-2">
        <Sparkles size={18} className="text-clay" />
        <span className="font-mono text-xs text-charcoal/50 uppercase tracking-widest">03</span>
      </div>
      <h3 className="font-heading font-bold text-charcoal text-xl mb-2">One-Click Enhancement</h3>
      <p className="font-body text-charcoal/60 text-sm mb-6 leading-relaxed">
        Intelligent upscaling, AI denoising, and HDR output. Schedule batch renders across your project timeline.
      </p>
      <div ref={gridRef} className="flex-1 bg-white rounded-xl border border-cream-dark/30 p-4 relative overflow-hidden">
        <p className="font-mono text-[10px] text-charcoal/40 uppercase tracking-widest mb-3">Render Schedule</p>
        <div className="grid grid-cols-7 gap-1.5 mb-4">
          {days.map((d, i) => (
            <div
              key={i}
              className={`aspect-square rounded-lg flex items-center justify-center text-xs font-mono font-medium transition-all duration-300 ${
                activeDay === i
                  ? 'bg-clay text-cream scale-95'
                  : 'bg-cream-dark/50 text-charcoal/50'
              }`}
            >
              {d}
            </div>
          ))}
        </div>
        <div className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-lg font-mono text-xs transition-all duration-300 ${
          saved ? 'bg-moss text-cream' : 'bg-cream-dark/50 text-charcoal/40'
        }`}>
          <Check size={12} /> {saved ? 'Saved' : 'Save'}
        </div>

        {cursorVisible && (
          <svg
            className="absolute transition-all duration-500 ease-out pointer-events-none"
            style={{ left: cursorPos.x, top: cursorPos.y }}
            width="16" height="20" viewBox="0 0 16 20"
          >
            <path d="M0 0L12 9L6 9L8 16L5 17L3 10L0 13Z" fill="#1A1A1A" stroke="#F2F0E9" strokeWidth="1" />
          </svg>
        )}
      </div>
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   FEATURES SECTION — "Interactive Functional Artifacts"
   ════════════════════════════════════════════════════════ */
function Features() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.feature-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 75%',
        },
        y: 60,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      })
    }, sectionRef)

    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} id="features" className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-clay uppercase tracking-widest">Capabilities</span>
          <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl mt-3 tracking-tight">
            More than just fast AI rendering
          </h2>
          <p className="font-body text-charcoal/60 mt-4 max-w-lg mx-auto">
            Three core tools that transform how architects and designers create photorealistic visuals.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          <div className="feature-card"><DiagnosticShuffler /></div>
          <div className="feature-card"><TelemetryTypewriter /></div>
          <div className="feature-card"><CursorScheduler /></div>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   BEFORE / AFTER COMPARISON SLIDER
   ════════════════════════════════════════════════════════ */
function BeforeAfterSlider({ before, after, label }) {
  const [sliderPos, setSliderPos] = useState(50)
  const containerRef = useRef(null)
  const isDragging = useRef(false)

  const handleMove = useCallback((clientX) => {
    if (!containerRef.current) return
    const rect = containerRef.current.getBoundingClientRect()
    const x = Math.max(0, Math.min(clientX - rect.left, rect.width))
    setSliderPos((x / rect.width) * 100)
  }, [])

  useEffect(() => {
    const onMouseMove = (e) => { if (isDragging.current) handleMove(e.clientX) }
    const onTouchMove = (e) => { if (isDragging.current) handleMove(e.touches[0].clientX) }
    const onUp = () => { isDragging.current = false }
    window.addEventListener('mousemove', onMouseMove)
    window.addEventListener('touchmove', onTouchMove)
    window.addEventListener('mouseup', onUp)
    window.addEventListener('touchend', onUp)
    return () => {
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('touchmove', onTouchMove)
      window.removeEventListener('mouseup', onUp)
      window.removeEventListener('touchend', onUp)
    }
  }, [handleMove])

  return (
    <div
      ref={containerRef}
      className="relative rounded-2xl-plus overflow-hidden cursor-col-resize select-none group"
      onMouseDown={(e) => { isDragging.current = true; handleMove(e.clientX) }}
      onTouchStart={(e) => { isDragging.current = true; handleMove(e.touches[0].clientX) }}
    >
      <img src={after} alt="AI Render" className="w-full h-full object-cover" draggable={false} />
      <div
        className="absolute inset-0 overflow-hidden"
        style={{ width: `${sliderPos}%` }}
      >
        <img src={before} alt="3D Model" className="w-full h-full object-cover" style={{ minWidth: containerRef.current?.offsetWidth || '100%' }} draggable={false} />
      </div>
      <div
        className="absolute top-0 bottom-0 w-0.5 bg-cream/80 z-10"
        style={{ left: `${sliderPos}%` }}
      >
        <div className="absolute top-1/2 -translate-y-1/2 -translate-x-1/2 w-10 h-10 rounded-full bg-cream/90 backdrop-blur-sm flex items-center justify-center shadow-lg border border-cream-dark/20">
          <GripVertical size={16} className="text-charcoal" />
        </div>
      </div>
      <div className="absolute top-4 left-4 bg-charcoal/70 backdrop-blur-sm rounded-full px-3 py-1">
        <span className="font-mono text-cream text-xs">3D Model</span>
      </div>
      <div className="absolute top-4 right-4 bg-clay/80 backdrop-blur-sm rounded-full px-3 py-1">
        <span className="font-mono text-cream text-xs">AI Render</span>
      </div>
      {label && (
        <div className="absolute bottom-4 left-4 bg-charcoal/60 backdrop-blur-sm rounded-full px-3 py-1">
          <span className="font-mono text-cream/80 text-xs">{label}</span>
        </div>
      )}
    </div>
  )
}

/* ════════════════════════════════════════════════════════
   SHOWCASE — Before/After Render Comparisons
   ════════════════════════════════════════════════════════ */
function Showcase() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.showcase-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const comparisons = [
    {
      before: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/sketches/001fe24a-4b19-452f-849f-5812caa67aa2.jpg',
      after: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/13e11f8a-67d9-4433-9ee1-abc7a8a1885d.jpg',
      label: 'Interior — Living Room',
    },
    {
      before: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/sketches/1e8e5292-07c2-4740-92fd-391bfae97115.jpg',
      after: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/0da278da-95d9-48be-9e80-14ca1e9d9f10.jpg',
      label: 'Exterior — Residential',
    },
  ]

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6 bg-charcoal">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-clay uppercase tracking-widest">See The Difference</span>
          <h2 className="font-heading font-bold text-cream text-3xl md:text-5xl mt-3 tracking-tight">
            From 3D model to photorealism
          </h2>
          <p className="font-body text-cream/50 mt-4 max-w-lg mx-auto">
            Drag the slider to compare raw 3D models with AI-rendered output. 100% geometric accuracy preserved.
          </p>
        </div>

        <div className="grid md:grid-cols-2 gap-6">
          {comparisons.map((c, i) => (
            <div key={i} className="showcase-item">
              <BeforeAfterSlider before={c.before} after={c.after} label={c.label} />
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   PROJECT TYPES — Interior, Exterior, Site Plan
   ════════════════════════════════════════════════════════ */
function ProjectTypes() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.project-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const projects = [
    {
      icon: <Home size={24} />,
      title: 'Interior AI Rendering',
      desc: 'Capture lighting, shadows, and textures with uncompromised realism.',
      image: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/0da278da-95d9-48be-9e80-14ca1e9d9f10.jpg',
    },
    {
      icon: <Building2 size={24} />,
      title: 'AI Architecture Rendering',
      desc: 'Render your vision in any context, weather, or time of day.',
      image: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/60935877-c7a9-41c1-8fd6-0a22848ff4ce.jpg',
    },
    {
      icon: <Map size={24} />,
      title: 'Site Plan Rendering',
      desc: 'Visualize fully detailed floorplans and masterplans in seconds.',
      image: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/2366e4d3-0b31-498f-adf2-f57ca170beb5.jpg',
    },
  ]

  return (
    <section ref={sectionRef} className="py-24 md:py-32 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-clay uppercase tracking-widest">Use Cases</span>
          <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl mt-3 tracking-tight">
            AI rendering for every project type
          </h2>
          <p className="font-body text-charcoal/60 mt-4 max-w-lg mx-auto">
            From intricate interiors to iconic exteriors and panoramic site plans.
          </p>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {projects.map((p, i) => (
            <div key={i} className="project-card group bg-cream border border-cream-dark/50 rounded-3xl-plus overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
              <div className="relative h-56 overflow-hidden">
                <img
                  src={p.image}
                  alt={p.title}
                  className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-charcoal/40 to-transparent" />
              </div>
              <div className="p-6">
                <div className="w-10 h-10 rounded-xl bg-moss/10 flex items-center justify-center text-moss mb-3">
                  {p.icon}
                </div>
                <h3 className="font-heading font-bold text-charcoal text-lg mb-2">{p.title}</h3>
                <p className="font-body text-charcoal/60 text-sm leading-relaxed mb-4">{p.desc}</p>
                <a href="#" className="link-lift inline-flex items-center gap-1.5 font-heading font-semibold text-clay text-sm">
                  Render for free <ArrowRight size={14} />
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   GALLERY — Before/After Grid
   ════════════════════════════════════════════════════════ */
function Gallery() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.gallery-pair', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.1,
        ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const pairs = [
    {
      sketch: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/sketches/2cb7a799-a2b4-45e9-b0a6-c0dc509cda67.jpg',
      render: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/df6d4904-5443-4fe4-a4b2-4ac450460aec.jpg',
    },
    {
      sketch: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/sketches/d62f0e5c-ac7c-473a-ae07-fb6d010ca4f1.jpg',
      render: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/60935877-c7a9-41c1-8fd6-0a22848ff4ce.jpg',
    },
    {
      sketch: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/sketches/b811331c-c105-44ba-a512-4c5555c29721.jpg',
      render: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/6804cd8b-cb09-42e9-a5f8-622459019bf4.jpg',
    },
    {
      sketch: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/sketches/9254ae2a-3727-43ba-8c2b-7a27df09d536.jpg',
      render: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/2366e4d3-0b31-498f-adf2-f57ca170beb5.jpg',
    },
    {
      sketch: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/sketches/19bc81c5-c8cf-4b45-b57c-432bcf714c76.jpg',
      render: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/4abe83fb-53c4-4e7c-8b73-f33cf4cad6f4.jpg',
    },
    {
      sketch: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/sketches/051cfbbb-3eda-4f8e-8a85-96285055aff6.jpg',
      render: 'https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/2ff116a2-47bc-4baa-8101-9360b23a7970.jpg',
    },
  ]

  return (
    <section ref={sectionRef} id="gallery" className="py-24 md:py-32 px-6 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-clay uppercase tracking-widest">Gallery</span>
          <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl mt-3 tracking-tight">
            Photorealistic AI renders. In seconds.
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {pairs.map((pair, i) => (
            <div key={i} className="gallery-pair group">
              <div className="relative rounded-2xl-plus overflow-hidden shadow-sm hover:shadow-lg transition-shadow duration-300">
                <div className="grid grid-cols-2">
                  <div className="relative">
                    <img src={pair.sketch} alt="3D Model" className="w-full h-44 object-cover" />
                    <div className="absolute bottom-2 left-2 bg-charcoal/70 backdrop-blur-sm rounded-full px-2 py-0.5">
                      <span className="font-mono text-cream text-[10px]">Model</span>
                    </div>
                  </div>
                  <div className="relative">
                    <img src={pair.render} alt="AI Render" className="w-full h-44 object-cover" />
                    <div className="absolute bottom-2 right-2 bg-clay/80 backdrop-blur-sm rounded-full px-2 py-0.5">
                      <span className="font-mono text-cream text-[10px]">Render</span>
                    </div>
                  </div>
                </div>
                <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-6 h-6 rounded-full bg-cream/90 flex items-center justify-center shadow-md opacity-0 group-hover:opacity-100 transition-opacity duration-300">
                  <ArrowRight size={10} className="text-charcoal" />
                </div>
              </div>
            </div>
          ))}
        </div>

        <div className="text-center mt-12">
          <MagneticButton variant="secondary">
            Explore Full Gallery <ArrowRight size={14} />
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   STATS BAR
   ════════════════════════════════════════════════════════ */
function StatsBar() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.stat-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 80%',
        },
        y: 30,
        opacity: 0,
        duration: 0.7,
        stagger: 0.08,
        ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const stats = [
    { value: '1M+', label: 'Renders Created' },
    { value: '~30s', label: 'Avg Render Time' },
    { value: '60K+', label: 'Active Users' },
    { value: '100%', label: 'Geometry Accuracy' },
  ]

  return (
    <section ref={sectionRef} className="py-16 px-6 bg-moss">
      <div className="max-w-6xl mx-auto grid grid-cols-2 md:grid-cols-4 gap-8">
        {stats.map(s => (
          <div key={s.label} className="stat-item text-center">
            <div className="font-heading font-bold text-cream text-3xl md:text-4xl">{s.value}</div>
            <div className="font-body text-cream/60 text-sm mt-1">{s.label}</div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   PHILOSOPHY — "The Manifesto"
   ════════════════════════════════════════════════════════ */
function Philosophy() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      const words = sectionRef.current.querySelectorAll('.reveal-word')
      gsap.from(words, {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 65%',
        },
        y: 40,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section
      ref={sectionRef}
      className="relative py-32 md:py-44 px-6 bg-charcoal overflow-hidden"
    >
      <div
        className="absolute inset-0 opacity-15"
        style={{
          backgroundImage: `url(https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/a5c92b74-8dec-40d0-a34a-9e6d413d4721.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 max-w-5xl mx-auto">
        <div className="mb-12">
          <p className="font-body text-cream/40 text-lg md:text-xl leading-relaxed max-w-2xl">
            <span className="reveal-word inline-block">Most </span>
            <span className="reveal-word inline-block">architectural </span>
            <span className="reveal-word inline-block">rendering </span>
            <span className="reveal-word inline-block">demands </span>
            <span className="reveal-word inline-block">expensive </span>
            <span className="reveal-word inline-block">GPUs, </span>
            <span className="reveal-word inline-block">hours </span>
            <span className="reveal-word inline-block">of </span>
            <span className="reveal-word inline-block">wait </span>
            <span className="reveal-word inline-block">time, </span>
            <span className="reveal-word inline-block">and </span>
            <span className="reveal-word inline-block">endless </span>
            <span className="reveal-word inline-block">prompt </span>
            <span className="reveal-word inline-block">tweaking.</span>
          </p>
        </div>

        <div>
          <h2 className="font-drama italic text-cream text-4xl md:text-6xl lg:text-7xl leading-[1.1]">
            <span className="reveal-word inline-block">We </span>
            <span className="reveal-word inline-block">focus </span>
            <span className="reveal-word inline-block">on: </span>
            <span className="reveal-word inline-block text-clay">instant, </span>
            <span className="reveal-word inline-block text-clay">accurate, </span>
            <span className="reveal-word inline-block">one-click </span>
            <span className="reveal-word inline-block">intelligence.</span>
          </h2>
        </div>

        <p className="reveal-word font-mono text-cream/30 text-xs mt-12 uppercase tracking-widest">
          No prompts. No GPU. No compromise.
        </p>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   PROTOCOL — "Sticky Stacking Archive"
   ════════════════════════════════════════════════════════ */
function Protocol() {
  const sectionRef = useRef(null)
  const cardsRef = useRef([])

  useEffect(() => {
    const ctx = gsap.context(() => {
      cardsRef.current.forEach((card, i) => {
        if (!card) return
        ScrollTrigger.create({
          trigger: card,
          start: `top ${80 + i * 5}px`,
          end: 'bottom top',
          pin: true,
          pinSpacing: false,
          onUpdate: (self) => {
            if (i < cardsRef.current.length - 1) {
              const progress = self.progress
              gsap.to(card, {
                scale: 1 - progress * 0.1,
                filter: `blur(${progress * 20}px)`,
                opacity: 1 - progress * 0.5,
                duration: 0.1,
                overwrite: 'auto',
              })
            }
          },
        })
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const steps = [
    {
      step: '01',
      title: 'Upload Your Scene',
      desc: 'Import directly from SketchUp, Revit, Rhino, Blender, or any major 3D tool. Drag and drop — no conversion needed.',
      animation: 'helix',
    },
    {
      step: '02',
      title: 'AI Analyzes Context',
      desc: 'Our engine auto-detects architectural context, materials, lighting conditions, and spatial relationships. Zero prompts required.',
      animation: 'scanner',
    },
    {
      step: '03',
      title: 'Render in One Click',
      desc: 'Photorealistic output in approximately 30 seconds. Edit with natural language — change time of day, materials, landscaping — instantly.',
      animation: 'waveform',
    },
  ]

  return (
    <section ref={sectionRef} id="protocol" className="py-24 px-6">
      <div className="max-w-7xl mx-auto mb-16 text-center">
        <span className="font-mono text-xs text-clay uppercase tracking-widest">How It Works</span>
        <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl mt-3 tracking-tight">
          Three steps to photorealism
        </h2>
      </div>

      <div className="max-w-4xl mx-auto space-y-6">
        {steps.map((s, i) => (
          <div
            key={s.step}
            ref={el => (cardsRef.current[i] = el)}
            className="stack-card bg-cream border border-cream-dark/50 rounded-3xl-plus p-8 md:p-12 shadow-lg"
          >
            <div className="flex flex-col md:flex-row gap-8 items-center">
              <div className="flex-1">
                <span className="font-mono text-clay text-sm">{s.step}</span>
                <h3 className="font-heading font-bold text-charcoal text-2xl md:text-3xl mt-2 mb-3">{s.title}</h3>
                <p className="font-body text-charcoal/60 leading-relaxed">{s.desc}</p>
              </div>
              <div className="w-48 h-48 md:w-56 md:h-56 flex items-center justify-center">
                {s.animation === 'helix' && <HelixAnimation />}
                {s.animation === 'scanner' && <ScannerAnimation />}
                {s.animation === 'waveform' && <WaveformAnimation />}
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  )
}

/* ─── SVG Animations ─── */
function HelixAnimation() {
  return (
    <div className="rotate-slow">
      <svg width="160" height="160" viewBox="0 0 160 160">
        {[0, 1, 2, 3, 4, 5].map(i => (
          <circle
            key={i}
            cx="80"
            cy="80"
            r={20 + i * 12}
            fill="none"
            stroke="#2E4036"
            strokeWidth="1"
            opacity={0.15 + i * 0.1}
            strokeDasharray={`${4 + i * 2} ${8 + i * 3}`}
          />
        ))}
        <circle cx="80" cy="80" r="4" fill="#CC5833" />
        <circle cx="80" cy="80" r="8" fill="none" stroke="#CC5833" strokeWidth="1" opacity="0.5" />
      </svg>
    </div>
  )
}

function ScannerAnimation() {
  const [scanY, setScanY] = useState(0)

  useEffect(() => {
    let frame
    let y = 0
    const animate = () => {
      y = (y + 0.5) % 160
      setScanY(y)
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  return (
    <svg width="160" height="160" viewBox="0 0 160 160">
      {Array.from({ length: 8 }).map((_, row) =>
        Array.from({ length: 8 }).map((_, col) => (
          <circle
            key={`${row}-${col}`}
            cx={20 + col * 18}
            cy={20 + row * 18}
            r="2"
            fill={Math.abs(20 + row * 18 - scanY) < 15 ? '#CC5833' : '#2E4036'}
            opacity={Math.abs(20 + row * 18 - scanY) < 15 ? 1 : 0.2}
          />
        ))
      )}
      <line x1="0" y1={scanY} x2="160" y2={scanY} stroke="#CC5833" strokeWidth="1" opacity="0.6" />
    </svg>
  )
}

function WaveformAnimation() {
  const [offset, setOffset] = useState(0)

  useEffect(() => {
    let frame
    let o = 0
    const animate = () => {
      o = (o + 2) % 1000
      setOffset(o)
      frame = requestAnimationFrame(animate)
    }
    frame = requestAnimationFrame(animate)
    return () => cancelAnimationFrame(frame)
  }, [])

  const path = 'M0,80 Q20,40 40,80 Q60,120 80,80 Q100,40 120,80 Q140,120 160,80'

  return (
    <svg width="160" height="160" viewBox="0 0 160 160">
      <path d={path} fill="none" stroke="#2E4036" strokeWidth="1" opacity="0.2" />
      <path
        d={path}
        fill="none"
        stroke="#CC5833"
        strokeWidth="2"
        strokeDasharray="1000"
        strokeDashoffset={offset}
        strokeLinecap="round"
      />
      <circle cx="80" cy="80" r="3" fill="#CC5833" opacity="0.8">
        <animate attributeName="r" values="3;5;3" dur="2s" repeatCount="indefinite" />
        <animate attributeName="opacity" values="0.8;0.4;0.8" dur="2s" repeatCount="indefinite" />
      </circle>
    </svg>
  )
}

/* ════════════════════════════════════════════════════════
   HOW IT WORKS — Visual Process (Vibe3D inspired)
   ════════════════════════════════════════════════════════ */
function HowItWorks() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.process-step', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.15,
        ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const steps = [
    { icon: <Upload size={28} />, title: 'Upload', desc: 'Import your 3D scene from any major platform' },
    { icon: <Wand2 size={28} />, title: 'Analyze', desc: 'AI auto-detects context and scene parameters' },
    { icon: <ImageIcon size={28} />, title: 'Render', desc: 'Photorealistic output in ~30 seconds' },
  ]

  return (
    <section ref={sectionRef} className="py-24 px-6 bg-cream-dark/30">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-clay uppercase tracking-widest">No Prompts Required</span>
          <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl mt-3 tracking-tight">
            Upload. Click. Done.
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((s, i) => (
            <div key={i} className="process-step text-center">
              <div className="w-16 h-16 mx-auto rounded-2xl bg-moss/10 flex items-center justify-center text-moss mb-4">
                {s.icon}
              </div>
              <h3 className="font-heading font-bold text-charcoal text-lg mb-2">{s.title}</h3>
              <p className="font-body text-charcoal/60 text-sm">{s.desc}</p>
              {i < steps.length - 1 && (
                <div className="hidden md:block absolute right-0 top-1/2 -translate-y-1/2">
                  <ArrowRight size={20} className="text-charcoal/20" />
                </div>
              )}
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   TESTIMONIALS
   ════════════════════════════════════════════════════════ */
function Testimonials() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.testimonial-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 40,
        opacity: 0,
        duration: 0.7,
        stagger: 0.12,
        ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const testimonials = [
    {
      quote: "Volexi cut our rendering pipeline from hours to seconds. The accuracy is indistinguishable from our manual V-Ray setups.",
      name: 'Priya Sharma',
      role: 'Principal Architect, Naksha Designs',
    },
    {
      quote: "The flythrough video feature alone saved us an entire week on our last client presentation. Absolutely transformative.",
      name: 'Marcus Chen',
      role: '3D Visualizer, Axis Atelier',
    },
    {
      quote: "No prompts, no fiddling — just upload and render. It understands architectural context better than any tool I've used.",
      name: 'Elena Vasquez',
      role: 'Interior Designer, ArchScale 1:1',
    },
  ]

  return (
    <section ref={sectionRef} className="py-24 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-clay uppercase tracking-widest">Testimonials</span>
          <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl mt-3 tracking-tight">
            Trusted by the industry
          </h2>
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {testimonials.map((t, i) => (
            <div key={i} className="testimonial-card bg-cream border border-cream-dark/50 rounded-2xl-plus p-6 md:p-8">
              <p className="font-body text-charcoal/70 text-sm leading-relaxed mb-6 italic">"{t.quote}"</p>
              <div className="flex items-center gap-3">
                <div className="w-10 h-10 rounded-full bg-moss flex items-center justify-center">
                  <span className="text-cream text-sm font-bold">{t.name[0]}</span>
                </div>
                <div>
                  <p className="font-heading font-semibold text-charcoal text-sm">{t.name}</p>
                  <p className="font-body text-charcoal/50 text-xs">{t.role}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   PRICING — Three-Tier Credit System
   ════════════════════════════════════════════════════════ */
function Pricing() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.pricing-card', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 50,
        opacity: 0,
        duration: 0.8,
        stagger: 0.15,
        ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const tiers = [
    {
      name: 'Starter',
      credits: '50',
      price: '$10',
      perCredit: '$0.20/credit',
      popular: false,
      features: [
        'Ultra-realistic renders',
        'All 3D format imports',
        'Standard resolution output',
        'Email support',
      ],
    },
    {
      name: 'Pro',
      credits: '150',
      price: '$25',
      perCredit: '$0.17/credit',
      popular: true,
      features: [
        'Everything in Starter',
        '4K resolution output',
        'Flythrough video generation',
        'Priority rendering queue',
        'Batch processing',
      ],
    },
    {
      name: 'Studio',
      credits: '500',
      price: '$75',
      perCredit: '$0.15/credit',
      popular: false,
      features: [
        'Everything in Pro',
        '8K resolution output',
        'Team collaboration',
        'API access',
        'Dedicated support',
        'Custom branding',
      ],
    },
  ]

  return (
    <section ref={sectionRef} id="pricing" className="py-24 md:py-32 px-6 bg-cream-dark/30">
      <div className="max-w-7xl mx-auto">
        <div className="text-center mb-6">
          <span className="font-mono text-xs text-clay uppercase tracking-widest">Simple Pricing</span>
          <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl mt-3 tracking-tight">
            Start free with 3 renders
          </h2>
          <p className="font-body text-charcoal/60 mt-4 max-w-md mx-auto">
            Buy more when you need them. No subscriptions. No hidden fees.
          </p>
        </div>

        <div className="flex justify-center mb-12">
          <div className="inline-flex items-center gap-2 bg-moss/10 rounded-full px-4 py-2">
            <Sparkles size={14} className="text-clay" />
            <span className="font-mono text-xs text-moss">3 free renders on signup — no card required</span>
          </div>
        </div>

        <div className="grid md:grid-cols-3 gap-6 max-w-5xl mx-auto">
          {tiers.map(tier => (
            <div
              key={tier.name}
              className={`pricing-card relative rounded-3xl-plus p-8 transition-all duration-300 ${
                tier.popular
                  ? 'bg-moss text-cream shadow-xl scale-105 ring-2 ring-clay/30'
                  : 'bg-cream border border-cream-dark/50'
              }`}
            >
              {tier.popular && (
                <div className="absolute -top-3 left-1/2 -translate-x-1/2 bg-clay text-cream text-xs font-heading font-bold px-4 py-1 rounded-full">
                  Popular
                </div>
              )}

              <h3 className={`font-heading font-bold text-xl ${tier.popular ? 'text-cream' : 'text-charcoal'}`}>
                {tier.name}
              </h3>
              <div className={`font-mono text-sm mt-1 ${tier.popular ? 'text-cream/60' : 'text-charcoal/50'}`}>
                {tier.credits} credits
              </div>

              <div className="mt-4 mb-1">
                <span className={`font-heading font-bold text-4xl ${tier.popular ? 'text-cream' : 'text-charcoal'}`}>
                  {tier.price}
                </span>
              </div>
              <div className={`font-mono text-xs ${tier.popular ? 'text-cream/50' : 'text-charcoal/40'}`}>
                {tier.perCredit}
              </div>

              <div className="my-6 border-t border-current/10" />

              <ul className="space-y-3 mb-8">
                {tier.features.map(f => (
                  <li key={f} className={`flex items-start gap-2 text-sm ${tier.popular ? 'text-cream/80' : 'text-charcoal/60'}`}>
                    <Check size={14} className={`mt-0.5 flex-shrink-0 ${tier.popular ? 'text-clay-light' : 'text-moss'}`} />
                    <span className="font-body">{f}</span>
                  </li>
                ))}
              </ul>

              <MagneticButton
                className="w-full justify-center"
                variant={tier.popular ? 'primary' : 'secondary'}
              >
                Buy Now <ArrowRight size={14} />
              </MagneticButton>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   FAQ
   ════════════════════════════════════════════════════════ */
function FAQ() {
  const [openIndex, setOpenIndex] = useState(null)
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.faq-item', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 30,
        opacity: 0,
        duration: 0.6,
        stagger: 0.08,
        ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  const faqs = [
    {
      q: 'What is Volexi?',
      a: 'Volexi is a cloud-based AI rendering platform specifically designed for architects and designers. Upload your 3D model from any major software and get photorealistic renders in approximately 30 seconds.',
    },
    {
      q: 'How does it compare to traditional renderers like V-Ray or Lumion?',
      a: 'Traditional renderers require powerful GPUs, complex scene setup, and long render times. Volexi produces photorealistic output in seconds with 100% geometric accuracy — all in the cloud, with no hardware requirements.',
    },
    {
      q: 'Do I need a powerful GPU?',
      a: 'No. Volexi is entirely cloud-based. All rendering happens on our servers. You just need a web browser and an internet connection.',
    },
    {
      q: 'What 3D software is supported?',
      a: 'Volexi supports imports from SketchUp, Revit, Rhino, Archicad, Blender, 3ds Max, Chief Architect, and Vectorworks. More integrations are being added regularly.',
    },
    {
      q: 'Is there a free plan?',
      a: 'Yes — every new account starts with 3 free renders. No credit card required. You can purchase additional credits whenever you need them.',
    },
    {
      q: 'How does pricing work?',
      a: 'Volexi uses a pay-as-you-go credit system. Each render costs one credit. Buy credits in packs starting at $10 for 50 credits. Volume discounts are available for larger packs.',
    },
  ]

  return (
    <section ref={sectionRef} className="py-24 px-6">
      <div className="max-w-3xl mx-auto">
        <div className="text-center mb-16">
          <span className="font-mono text-xs text-clay uppercase tracking-widest">FAQ</span>
          <h2 className="font-heading font-bold text-charcoal text-3xl md:text-5xl mt-3 tracking-tight">
            Common questions
          </h2>
        </div>

        <div className="space-y-3">
          {faqs.map((faq, i) => (
            <div
              key={i}
              className="faq-item bg-cream border border-cream-dark/50 rounded-2xl overflow-hidden"
            >
              <button
                className="w-full flex items-center justify-between p-5 text-left"
                onClick={() => setOpenIndex(openIndex === i ? null : i)}
              >
                <span className="font-heading font-semibold text-charcoal text-sm pr-4">{faq.q}</span>
                <ChevronDown
                  size={18}
                  className={`text-charcoal/40 flex-shrink-0 transition-transform duration-300 ${
                    openIndex === i ? 'rotate-180' : ''
                  }`}
                />
              </button>
              <div
                className={`overflow-hidden transition-all duration-300 ${
                  openIndex === i ? 'max-h-48 pb-5' : 'max-h-0'
                }`}
              >
                <p className="font-body text-charcoal/60 text-sm leading-relaxed px-5">{faq.a}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   FINAL CTA
   ════════════════════════════════════════════════════════ */
function FinalCTA() {
  const sectionRef = useRef(null)

  useEffect(() => {
    const ctx = gsap.context(() => {
      gsap.from('.final-cta-content > *', {
        scrollTrigger: {
          trigger: sectionRef.current,
          start: 'top 70%',
        },
        y: 40,
        opacity: 0,
        duration: 0.8,
        stagger: 0.1,
        ease: 'power3.out',
      })
    }, sectionRef)
    return () => ctx.revert()
  }, [])

  return (
    <section ref={sectionRef} className="py-32 px-6 bg-charcoal relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-10"
        style={{
          backgroundImage: `url(https://d32r4kqnrabo6c.cloudfront.net/pseo/renders/70930c17-c830-4d5e-87fa-c4cf73a363ce.jpg)`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
        }}
      />

      <div className="relative z-10 max-w-3xl mx-auto text-center final-cta-content">
        <div className="inline-flex items-center gap-2 bg-clay/20 rounded-full px-4 py-1.5 mb-6">
          <span className="w-2 h-2 rounded-full bg-clay pulse-dot" />
          <span className="font-mono text-xs text-clay">HyperReal Engine 2.0 Live</span>
        </div>

        <h2 className="font-heading font-bold text-cream text-3xl md:text-5xl lg:text-6xl tracking-tight leading-tight">
          Impress clients with{' '}
          <span className="font-drama italic text-clay">photorealistic</span>{' '}
          AI rendering
        </h2>

        <p className="font-body text-cream/50 mt-6 max-w-lg mx-auto leading-relaxed">
          Join 60,000+ architects and designers who've already made the switch. Speed, quality, accuracy — all in one platform.
        </p>

        <div className="mt-8 flex flex-wrap items-center justify-center gap-4">
          <MagneticButton variant="primary">
            Start 3 Free Renders <ArrowRight size={16} />
          </MagneticButton>
        </div>
      </div>
    </section>
  )
}

/* ════════════════════════════════════════════════════════
   FOOTER
   ════════════════════════════════════════════════════════ */
function Footer() {
  const columns = [
    {
      title: 'Product',
      links: ['HyperReal Rendering', 'Flythrough Videos', 'Render Enhancement', 'Batch Processing', 'API'],
    },
    {
      title: 'Use Cases',
      links: ['Interior Design', 'Architecture', 'Site Planning'],
    },
    {
      title: 'Compatible With',
      links: ['SketchUp', 'Revit', 'Rhino', 'Archicad', 'Blender', '3ds Max'],
    },
    {
      title: 'Company',
      links: ['About', 'Pricing', 'Gallery', 'Blog', 'Privacy', 'Terms'],
    },
  ]

  return (
    <footer className="bg-charcoal rounded-t-4xl pt-16 pb-8 px-6">
      <div className="max-w-7xl mx-auto">
        <div className="grid grid-cols-2 md:grid-cols-5 gap-8 mb-16">
          <div className="col-span-2 md:col-span-1">
            <h3 className="font-heading font-bold text-cream text-xl mb-2">Volexi</h3>
            <p className="font-body text-cream/40 text-sm leading-relaxed">
              AI-powered 3D rendering for architects & designers. Photorealism in seconds.
            </p>
          </div>

          {columns.map(col => (
            <div key={col.title}>
              <h4 className="font-heading font-semibold text-cream/60 text-xs uppercase tracking-widest mb-4">
                {col.title}
              </h4>
              <ul className="space-y-2">
                {col.links.map(link => (
                  <li key={link}>
                    <a href="#" className="link-lift font-body text-cream/40 text-sm hover:text-cream/70 transition-colors inline-block">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>

        <div className="border-t border-cream/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="font-body text-cream/30 text-xs">
            &copy; {new Date().getFullYear()} Volexi. All rights reserved.
          </p>

          <div className="flex items-center gap-2">
            <span className="w-2 h-2 rounded-full bg-green-400 pulse-dot" />
            <span className="font-mono text-cream/40 text-xs">All Systems Operational</span>
          </div>
        </div>
      </div>
    </footer>
  )
}

/* ════════════════════════════════════════════════════════
   APP — Root Composition
   ════════════════════════════════════════════════════════ */
function App() {
  return (
    <>
      <NoiseOverlay />
      <Navbar />
      <Hero />
      <Features />
      <Showcase />
      <StatsBar />
      <HowItWorks />
      <ProjectTypes />
      <Philosophy />
      <Protocol />
      <Gallery />
      <Testimonials />
      <Pricing />
      <FAQ />
      <FinalCTA />
      <Footer />
    </>
  )
}

export default App
