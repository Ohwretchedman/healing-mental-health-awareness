'use client'

import { useEffect, useState } from 'react'
import { messages } from '@/lib/messages'

function getRandomMessage() {
  return messages[Math.floor(Math.random() * messages.length)]
}

export default function Home() {
  const [message, setMessage] = useState(messages[0])

  useEffect(() => {
    setMessage(getRandomMessage())
  }, [])

  return (
    <main className="relative flex items-center justify-center min-h-screen overflow-hidden bg-[#f7e9e4]">
      
      {/* Soft pastel gradient background */}
      <div className="absolute inset-0 bg-gradient-to-br from-pink-200 via-rose-100 to-amber-100 animate-gradientSlow" />

      {/* Golden glow overlay */}
      <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,rgba(255,215,150,0.4),transparent_70%)]" />

      {/* Soft vignette edges */}
      <div className="absolute inset-0 shadow-[inset_0_0_200px_rgba(0,0,0,0.25)]" />

      {/* Content */}
      <div className="relative z-10 max-w-4xl px-8 text-center">
        <h1 className="text-4xl md:text-6xl font-semibold text-[#fff7f2] drop-shadow-[0_4px_20px_rgba(0,0,0,0.4)] leading-tight animate-fadeUp whitespace-pre-line">
          {message.content}
        </h1>

        <p className="mt-8 text-lg tracking-widest text-white/70 uppercase">
          Mental Health Awareness
        </p>
      </div>
    </main>
  )
}