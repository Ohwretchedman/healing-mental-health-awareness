'use client'

import { useEffect, useState, useRef } from 'react'
import { messages } from '@/lib/messages'

function getRandomMessage() {
  return messages[Math.floor(Math.random() * messages.length)]
}

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null)
  const [showCard, setShowCard] = useState(false)
  const [message, setMessage] = useState(messages[0])

  useEffect(() => {
    // Pick a random message immediately
    setMessage(getRandomMessage())

    // Start hero → card transition
    const timer = setTimeout(() => setShowCard(true), 3250)

    // Try to play audio after a short delay
    const playAudio = async () => {
      if (audioRef.current) {
        try {
          await audioRef.current.play()
        } catch (err) {
          console.warn('Autoplay blocked. Audio will start on user interaction.', err)
        }
      }
    }
    playAudio()

    return () => clearTimeout(timer)
  }, [])

  // Play audio again if user taps anywhere (mobile autoplay workaround)
  const handleInteraction = () => {
    if (audioRef.current && audioRef.current.paused) {
      audioRef.current.play()
    }
  }

  return (
    <main
      onClick={handleInteraction}
      className="relative flex items-center justify-center min-h-screen overflow-hidden"
    >
      {/* AUDIO */}
      <audio ref={audioRef} src="/calm.mp3" loop className="hidden" />

      {/* DARK HERO SCREEN */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-opacity duration-1000 ${
          showCard ? 'opacity-0' : 'opacity-100'
        }`}
      >
        {/* Background Gradient + Zoom */}
        <div className="absolute inset-0 bg-gradient-to-br from-slate-800 via-slate-900 to-black animate-zoomSlow" />

        {/* Slow grain overlay */}
        <div className="absolute inset-0 bg-[url('/grain.png')] opacity-10 animate-grainSlow pointer-events-none" />

        {/* Light radial glow */}
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top,rgba(255,255,255,0.05),transparent_60%)]" />

        {/* Hero Text */}
        <h1 className="relative z-10 text-white text-4xl md:text-6xl font-light tracking-wide text-center leading-tight animate-heartbeat">
          UoN Mental Health<br />Awareness 2026
          <span className="absolute inset-0 bg-gradient-to-r from-white/40 via-white/10 to-white/40 bg-clip-text text-transparent animate-shimmer"></span>
        </h1>
      </div>

      {/* MESSAGE CARD */}
      <div
        className={`absolute inset-0 flex items-center justify-center transition-all duration-1000 ${
          showCard ? 'opacity-100 scale-100' : 'opacity-0 scale-95'
        }`}
      >
        <div className="absolute inset-0 bg-[#f4d9d4]" />
        <div className="absolute inset-0 bg-gradient-to-br from-[#e8bfb8] via-[#f4d9d4] to-[#d7a9a2]" />
        <div className="relative z-10 max-w-md w-[90%] bg-white/30 backdrop-blur-xl rounded-2xl p-10 shadow-2xl text-center border border-white/40">
          <h2 className="text-2xl font-semibold text-white mb-6">
            UoN Mental Health Awareness 2026
          </h2>
          <p className="text-white text-lg leading-relaxed whitespace-pre-line">
            {message.content}
          </p>
          <button
            onClick={() => setMessage(getRandomMessage())}
            className="mt-8 px-6 py-3 bg-white/70 text-slate-700 rounded-full text-sm tracking-wide hover:bg-white transition"
          >
            Tap for Another Message
          </button>
        </div>
      </div>
    </main>
  )
}