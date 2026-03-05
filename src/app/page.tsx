"use client";
import { hashStringToNumber } from "@/lib/personalize";
import { useEffect, useState, useRef } from "react";
import { messages, Message } from "@/lib/messages";
import { Info } from "lucide-react";
import { Sun, Moon } from "lucide-react";
const cardTitles = [
  "Hello, Brave Soul! Your Journey to Wellness Begins Here",
  "A Thought for Your Well-Being",
  "Hello! Pause and Breathe for a Moment",
  "Welcome! This is Your Moment of Calm",
  "Welcome, Friend! A Little Light for Your Day",
  "Greetings! A Small Step Toward Peace",
  "Welcome! Let Kindness Meet You Here",
  "Welcome! Be Lifted Up by This Thought",
  "Hello! A Gentle Reminder for You",
  "Welcome! A Thought to Brighten Your Day",
];

interface CardHeaderProps {
  darkMode: boolean;
}

function CardHeader({ darkMode }: CardHeaderProps) {
  const [title, setTitle] = useState<string>(""); // start empty to avoid SSR mismatch

  useEffect(() => {
    const randomTitle =
      cardTitles[Math.floor(Math.random() * cardTitles.length)];
    setTitle(randomTitle);
  }, []);

  return (
    <h2
      className={`text-3xl md:text-4xl font-bold mb-6 tracking-wide drop-shadow-md ${
        darkMode ? "text-emerald-100" : "text-emerald-900"
      }`}
    >
      {title} 👇
    </h2>
  );
}

export default function Home() {
  const audioRef = useRef<HTMLAudioElement>(null);
  const [showInfo, setShowInfo] = useState(false);
  const [showCard, setShowCard] = useState(false);
  const [messageIndex, setMessageIndex] = useState(0);
  const [orderedMessages, setOrderedMessages] = useState<Message[]>([]);

  // 🌙 Dark is now default
  const [darkMode, setDarkMode] = useState(true);

  // Ribbon breathing duration synced to BPM (default 60 BPM calm)
  const [breathDuration, setBreathDuration] = useState(6);

  const [ribbons, setRibbons] = useState<
    { left: number; top: number; size: number; speed: number; delay: number }[]
  >([]);

  const playAudio = async () => {
    if (audioRef.current && audioRef.current.paused) {
      try {
        await audioRef.current.play();

        // If your calm.mp3 is ~60 BPM
        const bpm = 60;
        setBreathDuration((60 / bpm) * 4);
      } catch (err) {
        console.warn("Autoplay blocked", err);
      }
    }
  };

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
    }));
    setRibbons(init);
  }, []);

  /* ---------------------------
     Floating Motion
  ---------------------------- */
  useEffect(() => {
    const animate = () => {
      setRibbons((prev) =>
        prev.map((r) => ({
          ...r,
          top: r.top <= -10 ? 110 : r.top - r.speed,
          left: r.left + Math.sin(r.top / 15) * 0.2,
        })),
      );
      requestAnimationFrame(animate);
    };
    animate();
  }, []);

  /* ---------------------------
   Setup
---------------------------- */
  useEffect(() => {
    const seed =
      localStorage.getItem("deviceSeed") ||
      (() => {
        const id = crypto.randomUUID();
        localStorage.setItem("deviceSeed", id);
        return id;
      })();

    const startIndex = hashStringToNumber(seed, messages.length);

    // rotate messages so personalized message comes first
    const rotated = [
      ...messages.slice(startIndex),
      ...messages.slice(0, startIndex),
    ];

    setOrderedMessages(rotated);
    setMessageIndex(0);

    const timer = setTimeout(() => setShowCard(true), 2800);

    playAudio();
    return () => clearTimeout(timer);
  }, [darkMode]);

  return (
    <main
      onClick={playAudio}
      className={`${
        darkMode ? "mental-dark" : "mental-light"
      } relative flex items-center justify-center min-h-screen overflow-hidden transition-all duration-700`}
    >
      <audio ref={audioRef} src="/calm.mp3" loop className="hidden" />

      {/* =========================
      FLOATING INFO BUTTON
========================= */}
      <div className="fixed bottom-8 right-8 z-50">
        <button
          onClick={(e) => {
            e.stopPropagation();
            setShowInfo(!showInfo);
          }}
          className={`w-12 h-12 flex items-center justify-center
      rounded-full backdrop-blur-lg border border-white/20
      shadow-lg transition-all duration-300
      hover:scale-110
      ${
        darkMode
          ? "bg-white/10 text-emerald-200"
          : "bg-white/70 text-emerald-800"
      }`}
        >
          <Info className="w-5 h-5" />
        </button>
        {showInfo && (
          <div
            className={`fixed bottom-24 right-8 max-w-xs p-5 rounded-2xl
      backdrop-blur-xl border border-white/20
      shadow-2xl text-sm leading-relaxed
      animate-fade-in
      ${
        darkMode
          ? "bg-green-900/70 text-emerald-100"
          : "bg-white/80 text-gray-800"
      }`}
          >
            <p className="font-semibold mb-2">About This Experience</p>

            <p>
              These reflections are part of the
              <strong> UoN Mental Health Awareness 2026 </strong>
              initiative.
            </p>

            <p className="mt-2">
              Take a moment to breathe, read slowly, and let the words settle
              gently.
            </p>
          </div>
        )}
      </div>

      {/* =========================
          GRAIN TEXTURE OVERLAY
      ========================= */}
      <div className="grain-overlay pointer-events-none absolute inset-0 z-10" />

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
            e.stopPropagation();
            setDarkMode(!darkMode);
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
========================= */}
      <div className="absolute inset-0 pointer-events-none">
        <div
          className={`absolute inset-0 bg-gradient-to-br ${
            darkMode
              ? "from-green-900 via-emerald-800 to-indigo-900"
              : "from-green-200 via-emerald-100 to-blue-100"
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
                  "linear-gradient(135deg, rgba(34,197,94,0.6), rgba(134,239,172,0.3))",
              }}
            />
          ))}
        </div>

        {/* Hero text: render ONLY if card is NOT shown */}
        {!showCard && (
          <div className="flex items-center justify-center h-full z-20">
            <h1
              className={`relative text-5xl md:text-7xl font-extrabold text-center leading-tight tracking-wide text-transparent bg-clip-text drop-shadow-lg ${
                darkMode
                  ? "bg-gradient-to-r from-emerald-300 via-teal-200 to-green-100"
                  : "bg-gradient-to-r from-green-600 via-green-400 to-teal-400"
              }`}
            >
              UoN Mental Health
              <br />
              Awareness 2026
            </h1>
          </div>
        )}
      </div>
      {/* =========================
  FLOATING MESSAGE CARD
========================= */}
      <div className="absolute inset-0 flex items-center justify-center pointer-events-auto">
        {/* 1️⃣ Subtle radial glow behind card for depth */}
        <div
          className="absolute inset-0 rounded-3xl pointer-events-none
                  bg-[radial-gradient(circle,rgba(34,197,94,0.08),transparent_80%)]
                  animate-fade-in-slow z-0"
        />

        {/* 2️⃣ Layered soft gradient overlays for richness */}
        <div
          className="absolute inset-0 pointer-events-none rounded-3xl
                  bg-gradient-to-tr from-green-900/20 via-emerald-800/15 to-teal-900/10
                  mix-blend-soft-light z-0"
        />

        <div
          className={`relative z-10 max-w-md w-[90%] backdrop-blur-2xl
     bg-white/30 border border-white/20
     rounded-3xl p-10 text-center
     shadow-[0_0_60px_rgba(34,197,94,0.25)]
     transition-opacity duration-1000
     card-float`}
          style={
            {
              opacity: showCard ? 1 : 0,
              "--breathDuration": `${breathDuration}s`,
            } as React.CSSProperties
          }
        >
          {/* =========================
      DYNAMIC CARD HEADER
    ========================= */}
          <CardHeader darkMode={darkMode} />

          {/* =========================
      LOVELY MESSAGE SECTION
    ========================= */}
          <div className="relative w-full flex justify-center mt-4">
            <div
              className={`relative z-20 max-w-[90%] md:max-w-md 
          bg-gradient-to-r ${
            darkMode
              ? "from-green-700 via-emerald-600 to-teal-500/20"
              : "from-green-100 via-green-200 to-teal-100"
          }
          rounded-2xl p-6 shadow-md text-center pointer-events-none
          animate-fade-in
        `}
            >
              <p
                className={`text-lg md:text-xl leading-relaxed whitespace-pre-line
            ${darkMode ? "text-gray-200" : "text-gray-800"} 
            font-medium tracking-wide
          `}
              >
                {/* Emoji before message */}
                {orderedMessages.length > 0 && (
                  <>
                    {orderedMessages[messageIndex].emoji && (
                      <span className="mr-2 text-2xl">
                        {orderedMessages[messageIndex].emoji}
                      </span>
                    )}
                    {orderedMessages[messageIndex].content}
                  </>
                )}
              </p>

              {/* Subtle sparkle overlay */}
              <div
                className="absolute inset-0 rounded-2xl pointer-events-none
                        bg-[radial-gradient(circle,rgba(255,255,255,0.05),transparent_60%)]"
              />
            </div>
          </div>

          {/* =========================
      TAP FOR ANOTHER MESSAGE BUTTON
    ========================= */}
          <div className="flex justify-center mt-6">
            <button
              onClick={() =>
                setMessageIndex((prev) => (prev + 1) % orderedMessages.length)
              }
              className={`px-6 py-3 rounded-full font-semibold text-sm md:text-base
  shadow-lg transition-all duration-300
  ${
    darkMode
      ? "bg-gradient-to-r from-green-600 via-emerald-500 to-teal-400 text-white hover:scale-105 hover:brightness-110"
      : "bg-gradient-to-r from-green-200 via-green-300 to-teal-200 text-gray-800 hover:scale-105 hover:brightness-105"
  }`}
            >
              ✨ Tap for Another Message ✨
            </button>
          </div>
        </div>
      </div>
    </main>
  );
}
