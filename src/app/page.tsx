'use client'

import { useEffect, useState, useRef } from 'react'
import { messages, Message } from '@/lib/messages'
import { getDeviceMessage } from '@/lib/personalize'
import { Sun, Moon } from 'lucide-react' // Icon package

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [showCard, setShowCard] = useState(false)
  const [message, setMessage] = useState<Message>(messages[0])
  const [audioReady, setAudioReady] = useState(false)
  const [particleIntensity, setParticleIntensity] = useState(0.5)
  const [darkMode, setDarkMode] = useState(true) // default dark

  const playAudio = async () => {
    if (audioRef.current && audioRef.current.paused) {
      try {
        await audioRef.current.play()
        setAudioReady(true)
      } catch (err) {
        console.warn('Autoplay blocked, tap anywhere to start audio.', err)
      }
    }
  }

  useEffect(() => {
    document.body.className = darkMode ? 'dark' : 'light'

    // Personalized message per device
    const deviceSeed = navigator.userAgent
    const personalized = getDeviceMessage(messages, deviceSeed)
    setMessage(personalized)

    const timer = setTimeout(() => setShowCard(true), 3250)

    playAudio()

    const updateParticles = () => {
      setParticleIntensity(Math.random() * 0.8 + 0.2)
      requestAnimationFrame(updateParticles)
    }
    updateParticles()

    return () => clearTimeout(timer)
  }, [darkMode])

  const handleInteraction = () => playAudio()

  return (
    <main
      onClick={handleInteraction}
      className={`relative flex items-center justify-center min-h-screen overflow-hidden transition-colors duration-500 ${
        darkMode ? 'bg-black' : 'bg-gray-100'
      }`}
    >
      <audio
        ref={audioRef}
        src="/calm.mp3"
        loop
        className="hidden"
        preload="auto"
      />

      {/* DARK/LIGHT TOGGLE ICON */}
      <div className="absolute top-8 right-8 z-30">
        <button
          onClick={(e) => {
            e.stopPropagation()
            setDarkMode(!darkMode)
          }}
          className="p-2 rounded-full bg-white/30 hover:bg-white/50 transition"
        >
          {darkMode ? <Sun className="w-5 h-5 text-yellow-300" /> : <Moon className="w-5 h-5 text-gray-800" />}
        </button>
      </div>

      {/* DARK HERO SCREEN */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
          showCard ? 'opacity-0' : 'opacity-100'
        }`}
      >
        <div
          className={`absolute inset-0 bg-gradient-to-br animate-zoomSlow ${
            darkMode
              ? 'from-slate-800 via-slate-900 to-black'
              : 'from-gray-300 via-gray-200 to-gray-100'
          }`}
        />

        <div className="absolute inset-0 bg-[url('/grain.png')] opacity-10 animate-grainSlow pointer-events-none" />
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_60%)]" />

        {/* Floating particles */}
        <div className="absolute inset-0 pointer-events-none">
          {Array.from({ length: 30 }).map((_, i) => {
            const size = Math.random() * 8 + 4
            const duration = Math.random() * 12 + 6
            const left = Math.random() * 100
            const top = Math.random() * 100
            return (
              <div
                key={i}
                className="absolute bg-white/30 rounded-full blur-sm animate-float-curve"
                style={{
                  width: `${size}px`,
                  height: `${size}px`,
                  top: `${top}%`,
                  left: `${left}%`,
                  animationDuration: `${duration}s`,
                  opacity: particleIntensity * (Math.random() * 0.6 + 0.3),
                }}
              />
            )
          })}
        </div>

        <h1
          className={`relative z-10 text-4xl md:text-6xl font-light tracking-wide text-center leading-tight ${
            audioReady ? 'animate-heartbeat-sync animate-shimmer-sync' : 'animate-heartbeat'
          } ${darkMode ? 'text-white' : 'text-gray-900'}`}
        >
          UoN Mental Health<br />Awareness 2026
          <span className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/10 to-white/40 bg-clip-text text-transparent"></span>
        </h1>
      </div>

      {/* MESSAGE CARD */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
          showCard ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <div
          className={`absolute inset-0 ${
            darkMode ? 'bg-[#f4d9d4]' : 'bg-gray-100'
          }`}
        />
        <div
          className={`absolute inset-0 bg-gradient-to-br ${
            darkMode
              ? 'from-[#e8bfb8] via-[#f4d9d4] to-[#d7a9a2]'
              : 'from-gray-200 via-gray-100 to-gray-50'
          }`}
        />
        <div
          className={`relative z-10 max-w-md w-[90%] bg-white/30 backdrop-blur-xl rounded-2xl p-10 shadow-2xl text-center border border-white/40 ${
            darkMode ? '' : 'text-gray-900'
          }`}
        >
          <h2 className={`text-2xl font-semibold mb-6 ${darkMode ? 'text-white' : 'text-gray-900'}`}>
            UoN Mental Health Awareness 2026
          </h2>
          <p className={`${darkMode ? 'text-white' : 'text-gray-900'} text-lg leading-relaxed whitespace-pre-line`}>
            {message.content}
          </p>
          <button
            onClick={() =>
              setMessage(messages[Math.floor(Math.random() * messages.length)])
            }
            className="mt-8 px-6 py-3 bg-white/70 text-slate-700 rounded-full text-sm tracking-wide hover:bg-white transition"
          >
            Tap for Another Message
          </button>
        </div>
      </div>
    </main>
  )
}