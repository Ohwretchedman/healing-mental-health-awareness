'use client'

import { useEffect, useState, useRef } from 'react'
import { messages, Message } from '@/lib/messages'
import { getDeviceMessage } from '@/lib/personalize'
import { Sun, Moon } from 'lucide-react'

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null)

  const [showCard, setShowCard] = useState(false)
  const [message, setMessage] = useState<Message>(messages[0])

  const [mounted, setMounted] = useState(false)

  useEffect(() => {
    setMounted(true)
  }, [])

  // 🌙 Dark is now default
  const [darkMode, setDarkMode] = useState(true)

  // Ribbon breathing duration synced to BPM (default 60 BPM calm)
  const [breathDuration, setBreathDuration] = useState(6)

  const [ribbons, setRibbons] = useState<
    { left: number; top: number; size: number; speed: number; delay: number }[]
  >([])

  const playAudio = async () => {
    if (audioRef.current && audioRef.current.paused) {
      try {
        await audioRef.current.play()

        // If your calm.mp3 is ~60 BPM
        const bpm = 60
        setBreathDuration(60 / bpm * 4)
      } catch (err) {
        console.warn('Autoplay blocked', err)
      }
    }
  }

  /* ---------------------------
     Initialize Ribbons
  ---------------------------- */
  useEffect(() => {
    const init = Array.from({ length: 16 }).map(() => ({
      left: Math.random() * 100,
      top: Math.random() * 100,
      size: Math.random() * 18 + 12,
      speed: Math.random() * 0.12 + 0.05,
      delay: Math.random() * 4,
    }))
    setRibbons(init)
  }, [])

  /* ---------------------------
     Floating Motion
  ---------------------------- */
  useEffect(() => {
    const animate = () => {
      setRibbons(prev =>
        prev.map(r => ({
          ...r,
          top: r.top <= -10 ? 110 : r.top - r.speed,
          left: r.left + Math.sin(r.top / 15) * 0.2,
        }))
      )
      requestAnimationFrame(animate)
    }
    animate()
  }, [])

  /* ---------------------------
     Setup
  ---------------------------- */
  useEffect(() => {
    const personalized = getDeviceMessage(messages, navigator.userAgent)
    setMessage(personalized)

    const timer = setTimeout(() => setShowCard(true), 2800)

    playAudio()
    return () => clearTimeout(timer)
  }, [darkMode])

  return (
    <main
      onClick={playAudio}
      className={`${
        darkMode ? 'mental-dark' : 'mental-light'
      } relative flex items-center justify-center min-h-screen overflow-hidden transition-all duration-700`}
>
      <audio ref={audioRef} src="/calm.mp3" loop className="hidden" />

      {/* =========================
          GRAIN TEXTURE OVERLAY
      ========================= */}
      <div
        className={`grain-overlay pointer-events-none absolute inset-0 z-10 ${
          mounted ? 'grain-visible' : ''
       }`}
      />

      {/* =========================
          HEARTBEAT BACKGROUND PULSE
      ========================== */}
      <div
        className="absolute inset-0 z-0 heartbeat-bg pointer-events-none"
        style={{ animationDuration: `${breathDuration}s` }}
      />

      {/* =========================
          SLOW MOVING WAVES
      ========================== */}
      <div className="absolute inset-0 pointer-events-none overflow-hidden">
        <div className="wave wave1" />
        <div className="wave wave2" />
      </div>

      {/* =========================
          THEME TOGGLE
      ========================== */}
      <div className="absolute top-8 right-8 z-40">
        <button
          onClick={(e) => {
            e.stopPropagation()
            setDarkMode(!darkMode)
          }}
          className="backdrop-blur-lg bg-white/10 border border-white/20 p-3 rounded-full 
                     shadow-lg hover:scale-110 transition-all duration-300"
        >
          {darkMode ? (
            <Sun className="w-5 h-5 text-yellow-300" />
          ) : (
            <Moon className="w-5 h-5 text-green-700" />
          )}
        </button>
      </div>

      {/* =========================
          HERO SECTION
      ========================== */}
      <div
        className={`absolute inset-0 transition-opacity duration-1000 ${
          showCard ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br ${
            darkMode
              ? 'from-green-900 via-emerald-800 to-indigo-900'
              : 'from-green-200 via-emerald-100 to-blue-100'
          }`}
        />

        {/* Ribbons */}
        <div className="absolute inset-0 pointer-events-none">
          {ribbons.map((r, i) => (
            <div
              key={i}
              className="absolute rounded-full breathing-glow"
              style={{
                width: `${r.size}px`,
                height: `${r.size}px`,
                top: `${r.top}%`,
                left: `${r.left}%`,
                animationDelay: `${r.delay}s`,
                animationDuration: `${breathDuration}s`,
                background:
                  'linear-gradient(135deg, rgba(34,197,94,0.6), rgba(134,239,172,0.3))',
              }}
            />
          ))}
        </div>

        <div className="flex items-center justify-center h-full">
          <h1
            className={`relative z-20 text-4xl md:text-6xl font-light text-center leading-tight ${
              darkMode ? 'text-white' : 'text-green-900'
            }`}
          >
            UoN Mental Health<br />Awareness 2026
          </h1>
        </div>
      </div>

      {/* =========================
          FLOATING MESSAGE CARD
      ========================== */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
          showCard ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <div
          className={`absolute inset-0 ${
            darkMode ? 'bg-green-950' : 'bg-green-50'
          }`}
        />

        <div
          className={`absolute inset-0 bg-gradient-to-br ${
            darkMode
              ? 'from-green-900 via-emerald-800 to-indigo-900'
              : 'from-green-200 via-emerald-100 to-blue-100'
          }`}
        />

        <div
          className="relative z-20 max-w-md w-[90%] backdrop-blur-2xl
                     bg-white/30 border border-white/20
                     rounded-3xl p-10 text-center
                     shadow-[0_0_60px_rgba(34,197,94,0.25)]
                     floating-card"
        >
          <h2
            className={`text-2xl font-semibold mb-6 ${
              darkMode ? 'text-white' : 'text-green-900'
            }`}
          >
            UoN Mental Health Awareness 2026
          </h2>

          <p
            className={`text-lg leading-relaxed whitespace-pre-line ${
              darkMode ? 'text-white' : 'text-green-900'
            }`}
          >
            {message.content}
          </p>

          <button
            onClick={() =>
              setMessage(messages[Math.floor(Math.random() * messages.length)])
            }
            className="mt-8 px-6 py-3 rounded-full
                       bg-white/70 text-green-800
                       hover:bg-white hover:scale-105
                       transition-all duration-300 shadow-md"
          >
            Tap for Another Message
          </button>
        </div>
      </div>
    </main>
  )
}