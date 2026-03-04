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
    <main className="relative flex items-center justify-center min-h-screen overflow-hidden">
      
      <div className={`absolute inset-0 bg-gradient-to-br ${message.colors} animate-gradientBG`} />

      <div className="absolute inset-0 bg-black/40 backdrop-blur-sm" />

      <div className="relative z-10 max-w-4xl px-6 text-center">
        <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight drop-shadow-2xl animate-fadeUp whitespace-pre-line">
          {message.content}
        </h1>
      </div>

    </main>
  )
}