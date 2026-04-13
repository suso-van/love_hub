/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState, useEffect, useCallback, useMemo } from 'react';
import { Heart, X, Star, Timer, FastForward, CheckCircle2, Settings, Flame, MessageCircle, User, Filter, Sun, Leaf } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';
import confetti from 'canvas-confetti';

interface Profile {
  id: number;
  name: string;
  age: string;
  bio: string;
  image: string;
}

const PROFILES: Profile[] = [
  {
    id: 1,
    name: "Sampad sadhu",
    age: "23+",
    bio: "Hobbies: Disturbing people, texting girls, online games.",
    image: "/profile1.jpg"
  },
  {
    id: 2,
    name: "Zishan Ahmed",
    age: "25+",
    bio: "Hobbies: Editting, cinematography, foodie..",
    image: "/profile2.jpg"
  },
  {
    id: 3,
    name: "Ritam Dalal",
    age: "26+",
    bio: "Hobbies: writting, photography, foodie, explorer...",
    image: "/profile3.jpg"
  }
];

const INITIAL_TIME = 5 * 3600; // 5 hours

const Logo = ({ size = "large" }: { size?: "small" | "large" }) => (
  <div className={`flex flex-col items-center justify-center ${size === "small" ? "scale-75 origin-left" : ""}`}>
    <motion.h1 
      initial={size === "large" ? { y: 20, opacity: 0 } : {}}
      animate={size === "large" ? { y: 0, opacity: 1 } : {}}
      transition={{ delay: 0.5 }}
      className={`font-cinzel font-bold text-white tracking-[0.15em] text-glow-gold ${size === "small" ? "text-xl" : "text-7xl"}`}
      style={{
        textShadow: '0 0 15px rgba(243, 156, 18, 0.6), 0 0 30px rgba(243, 156, 18, 0.3)'
      }}
    >
      LOVE HUB
    </motion.h1>
    <motion.div 
      initial={size === "large" ? { scale: 0, opacity: 0 } : {}}
      animate={size === "large" ? { scale: 1, opacity: 1 } : {}}
      transition={{ delay: 0.8, type: "spring" }}
      className={`relative ${size === "small" ? "mt-0.5" : "mt-4"}`}
    >
      <svg 
        width={size === "small" ? "40" : "100"} 
        height={size === "small" ? "20" : "50"} 
        viewBox="0 0 100 50" 
        fill="none" 
        stroke="currentColor" 
        strokeWidth="1.5" 
        className="text-white drop-shadow-[0_0_10px_rgba(243,156,18,0.8)]"
      >
        {/* Stylized Pinky Promise Hands */}
        <path d="M35 35 Q 30 30, 25 35 T 15 35" strokeLinecap="round" />
        <path d="M38 30 Q 33 25, 28 30 T 18 30" strokeLinecap="round" />
        <path d="M65 35 Q 70 30, 75 35 T 85 35" strokeLinecap="round" />
        <path d="M62 30 Q 67 25, 72 30 T 82 30" strokeLinecap="round" />
        {/* The Hook */}
        <path d="M45 25 Q 50 20, 55 25" strokeLinecap="round" />
        <path d="M45 30 Q 50 25, 55 30" strokeLinecap="round" />
        {/* Heart Glow */}
        <path d="M50 40 Q 35 25, 50 15 Q 65 25, 50 40" fill="currentColor" fillOpacity="0.15" stroke="none" />
      </svg>
      {/* Sparkles */}
      {size === "large" && (
        <>
          <motion.div 
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2 }}
            className="absolute -top-2 -left-4 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_white]"
          />
          <motion.div 
            animate={{ opacity: [0, 1, 0], scale: [0.5, 1, 0.5] }}
            transition={{ repeat: Infinity, duration: 2, delay: 1 }}
            className="absolute -bottom-2 -right-4 w-1 h-1 bg-white rounded-full shadow-[0_0_8px_white]"
          />
        </>
      )}
    </motion.div>
  </div>
);

export default function App() {
  const [isLoading, setIsLoading] = useState(true);
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isMatched, setIsMatched] = useState(false);
  const [showRejected, setShowRejected] = useState(false);
  const [timeLeft, setTimeLeft] = useState(INITIAL_TIME);
  const [isTimerRunning, setIsTimerRunning] = useState(false);
  const [showRatingModal, setShowRatingModal] = useState(false);
  const [rating, setRating] = useState(0);
  const [isSubmitted, setIsSubmitted] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => setIsLoading(false), 5000);
    return () => clearTimeout(timer);
  }, []);

  const triggerConfetti = useCallback(() => {
    const duration = 3 * 1000;
    const animationEnd = Date.now() + duration;
    const defaults = { startVelocity: 30, spread: 360, ticks: 60, zIndex: 0 };

    const randomInRange = (min: number, max: number) => Math.random() * (max - min) + min;

    const interval: any = setInterval(function() {
      const timeLeft = animationEnd - Date.now();

      if (timeLeft <= 0) {
        return clearInterval(interval);
      }

      const particleCount = 50 * (timeLeft / duration);
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.1, 0.3), y: Math.random() - 0.2 }, colors: ['#E67E22', '#F1C40F', '#C0392B'] });
      confetti({ ...defaults, particleCount, origin: { x: randomInRange(0.7, 0.9), y: Math.random() - 0.2 }, colors: ['#E67E22', '#F1C40F', '#C0392B'] });
    }, 250);
  }, []);

  useEffect(() => {
    let timer: any;
    if (isTimerRunning && timeLeft > 0) {
      timer = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0 && isTimerRunning) {
      setIsTimerRunning(false);
      setShowRatingModal(true);
      playChime();
    }
    return () => clearInterval(timer);
  }, [isTimerRunning, timeLeft]);

  const playChime = () => {
    try {
      const audioContext = new (window.AudioContext || (window as any).webkitAudioContext)();
      const oscillator = audioContext.createOscillator();
      const gainNode = audioContext.createGain();

      oscillator.connect(gainNode);
      gainNode.connect(audioContext.destination);

      oscillator.type = 'sine';
      oscillator.frequency.setValueAtTime(440, audioContext.currentTime);
      oscillator.frequency.exponentialRampToValueAtTime(880, audioContext.currentTime + 0.5);

      gainNode.gain.setValueAtTime(0.1, audioContext.currentTime);
      gainNode.gain.exponentialRampToValueAtTime(0.01, audioContext.currentTime + 0.5);

      oscillator.start();
      oscillator.stop(audioContext.currentTime + 0.5);
    } catch (e) {
      console.error('Audio chime failed', e);
    }
  };

  const handleSwipe = (direction: 'left' | 'right') => {
    if (direction === 'right') {
      if (currentIndex === PROFILES.length - 1) {
        setIsMatched(true);
        setIsTimerRunning(true);
        triggerConfetti();
      } else {
        setShowRejected(true);
        setTimeout(() => {
          setShowRejected(false);
          setCurrentIndex((prev) => prev + 1);
        }, 1000);
      }
    } else {
      setCurrentIndex((prev) => (prev + 1) % PROFILES.length);
    }
  };

  const formatTime = (seconds: number) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const fastForward = () => {
    setTimeLeft(0);
  };

  const FallingLeaves = useMemo(() => {
    const colors = ['text-autumn-orange', 'text-autumn-red', 'text-autumn-gold'];
    return Array.from({ length: 20 }).map((_, i) => (
      <motion.div
        key={i}
        initial={{ 
          x: Math.random() * window.innerWidth, 
          y: -100,
          scale: Math.random() * 0.5 + 0.5,
          opacity: 0.6,
          rotate: Math.random() * 360
        }}
        animate={{ 
          y: window.innerHeight + 100,
          x: (Math.random() - 0.5) * 400 + (Math.random() * window.innerWidth),
          rotate: Math.random() * 720
        }}
        transition={{ 
          duration: Math.random() * 15 + 10, 
          repeat: Infinity, 
          ease: "linear",
          delay: Math.random() * 10
        }}
        className={`fixed pointer-events-none z-0 ${colors[i % colors.length]}`}
      >
        <Leaf className="w-6 h-6 fill-current" />
      </motion.div>
    ));
  }, []);

  const AutumnScenery = () => (
    <div className="fixed inset-0 pointer-events-none overflow-hidden z-0">
      {/* Sun with golden flash */}
      <motion.div 
        animate={{ 
          scale: [1, 1.1, 1],
          opacity: [0.4, 0.6, 0.4]
        }}
        transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
        className="absolute -top-20 -right-20 w-64 h-64 bg-autumn-gold rounded-full blur-[80px] opacity-40"
      />
      <div className="absolute top-10 right-10">
        <motion.div
          animate={{ rotate: 360 }}
          transition={{ repeat: Infinity, duration: 20, ease: "linear" }}
        >
          <Sun className="w-16 h-16 text-autumn-gold opacity-30" />
        </motion.div>
      </div>

      {/* Tree */}
      <div className="absolute bottom-0 left-[-50px] md:left-10">
        <motion.div
          animate={{ rotate: [-1, 1, -1] }}
          transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
          className="relative"
        >
          {/* Trunk */}
          <div className="w-8 h-64 bg-autumn-brown rounded-t-full" />
          {/* Leaves/Canopy */}
          <div className="absolute -top-40 -left-24 w-56 h-56 bg-autumn-orange/40 rounded-full blur-2xl" />
          <div className="absolute -top-32 -left-16 w-40 h-40 bg-autumn-red/30 rounded-full blur-xl" />
          <div className="absolute -top-48 -left-8 w-48 h-48 bg-autumn-gold/30 rounded-full blur-2xl" />
        </motion.div>
      </div>

      {/* Animated Realistic Couple Walking Across */}
      <motion.div
        initial={{ x: -200 }}
        animate={{ x: "100vw" }}
        transition={{ duration: 45, repeat: Infinity, ease: "linear" }}
        className="absolute bottom-10 flex items-end opacity-40 z-10 pointer-events-none scale-75"
      >
        <svg width="120" height="160" viewBox="0 0 120 160">
          {/* Man Silhouette */}
          <g transform="translate(60, 0)">
            <circle cx="20" cy="20" r="8" fill="#2C3E50" />
            <path d="M15 30 Q 20 25, 25 30 L 30 70 Q 20 75, 10 70 Z" fill="#2C3E50" />
            {/* Legs */}
            <motion.path 
              d="M15 70 L 10 120" stroke="#2C3E50" strokeWidth="8" strokeLinecap="round"
              animate={{ d: ["M15 70 L 5 120", "M15 70 L 25 120", "M15 70 L 5 120"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path 
              d="M25 70 L 30 120" stroke="#2C3E50" strokeWidth="8" strokeLinecap="round"
              animate={{ d: ["M25 70 L 35 120", "M25 70 L 15 120", "M25 70 L 35 120"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
          {/* Woman Silhouette */}
          <g transform="translate(10, 5)">
            <circle cx="20" cy="22" r="7" fill="#2C3E50" />
            <path d="M12 32 Q 20 28, 28 32 L 35 75 Q 20 80, 5 75 Z" fill="#2C3E50" />
            {/* Legs */}
            <motion.path 
              d="M15 75 L 10 125" stroke="#2C3E50" strokeWidth="7" strokeLinecap="round"
              animate={{ d: ["M15 75 L 25 125", "M15 75 L 5 125", "M15 75 L 25 125"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
            <motion.path 
              d="M25 75 L 30 125" stroke="#2C3E50" strokeWidth="7" strokeLinecap="round"
              animate={{ d: ["M25 75 L 5 125", "M25 75 L 25 125", "M25 75 L 5 125"] }}
              transition={{ duration: 1.5, repeat: Infinity, ease: "easeInOut" }}
            />
          </g>
        </svg>
      </motion.div>

      {/* Animated Realistic Couple Silhouette Walking Away (Centered for Depth) */}
      <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-full max-w-lg h-64 flex justify-center items-end pb-12 pointer-events-none">
        <motion.div
          animate={{ 
            y: [0, -4, 0],
            scale: [1, 1.02, 1]
          }}
          transition={{ repeat: Infinity, duration: 2, ease: "easeInOut" }}
          className="relative flex items-end gap-4 opacity-30"
        >
          {/* Woman (Back View) */}
          <div className="relative flex flex-col items-center">
            <div className="w-6 h-6 bg-[#2C3E50] rounded-full mb-1" />
            <div className="w-10 h-16 bg-[#2C3E50] rounded-t-xl" />
            <div className="flex gap-1 -mt-1">
              <motion.div 
                animate={{ height: [35, 45, 35], y: [0, -2, 0] }}
                transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
                className="w-4 bg-[#2C3E50] rounded-b-md" 
              />
              <motion.div 
                animate={{ height: [45, 35, 45], y: [-2, 0, -2] }}
                transition={{ repeat: Infinity, duration: 1, ease: "easeInOut" }}
                className="w-4 bg-[#2C3E50] rounded-b-md" 
              />
            </div>
          </div>

          {/* Man (Back View) */}
          <div className="relative flex flex-col items-center">
            <div className="w-7 h-7 bg-[#2C3E50] rounded-full mb-1" />
            <div className="w-12 h-18 bg-[#2C3E50] rounded-t-2xl" />
            <div className="flex gap-1 -mt-1">
              <motion.div 
                animate={{ height: [40, 50, 40], y: [0, -2, 0] }}
                transition={{ repeat: Infinity, duration: 1, ease: "easeInOut", delay: 0.2 }}
                className="w-5 bg-[#2C3E50] rounded-b-md" 
              />
              <motion.div 
                animate={{ height: [50, 40, 50], y: [-2, 0, -2] }}
                transition={{ repeat: Infinity, duration: 1, ease: "easeInOut", delay: 0.2 }}
                className="w-5 bg-[#2C3E50] rounded-b-md" 
              />
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  );

  if (isLoading) {
    return (
      <div className="min-h-screen bg-autumn-cream flex flex-col items-center justify-center p-6 overflow-hidden relative">
        {/* Animated Background Image (Ken Burns Effect) */}
        <motion.div 
          initial={{ scale: 1.2, x: -20 }}
          animate={{ scale: 1, x: 0 }}
          transition={{ duration: 10, ease: "linear" }}
          className="absolute inset-0 z-0"
        >
          <img 
            src="https://images.unsplash.com/photo-1444492417251-9c84a5fa18e0?auto=format&fit=crop&w=1920&q=80" 
            alt="Autumn Forest"
            className="w-full h-full object-cover opacity-60"
            referrerPolicy="no-referrer"
          />
          <div className="absolute inset-0 bg-gradient-to-b from-autumn-cream/40 via-transparent to-autumn-cream/80" />
        </motion.div>

        <div className="fixed inset-0 bg-autumn-glow golden-glow pointer-events-none z-10" />
        <AutumnScenery />
        
        <div className="text-center mb-12 relative z-20">
          <Logo />
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2 }}
            className="mt-6 flex flex-col items-center gap-3"
          >
            <div className="w-48 h-1.5 bg-autumn-brown/10 rounded-full overflow-hidden backdrop-blur-sm">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: "100%" }}
                transition={{ duration: 4.5, ease: "easeInOut" }}
                className="h-full autumn-gradient"
              />
            </div>
            <span className="text-white font-bold uppercase tracking-[0.3em] text-[10px] bg-white/20 px-3 py-1 rounded-full backdrop-blur-sm">
              Entering the Autumn of Love
            </span>
          </motion.div>
        </div>

        <motion.div
          initial={{ scale: 0, opacity: 0 }}
          animate={{ scale: [0, 1.2, 1], opacity: 1 }}
          transition={{ duration: 1.5, times: [0, 0.7, 1], ease: "easeOut" }}
          className="relative z-20"
        >
          <div className="relative flex flex-col items-center justify-center">
            <motion.div
              animate={{
                scale: [1, 1, 1.1, 1],
              }}
              transition={{
                duration: 4,
                repeat: Infinity,
                times: [0, 0.7, 0.8, 1],
              }}
              className="relative"
            >
              <svg width="200" height="200" viewBox="0 0 200 200" className="drop-shadow-2xl">
                <defs>
                  <linearGradient id="goldGrad" x1="0%" y1="0%" x2="0%" y2="100%">
                    <stop offset="0%" stopColor="#FFD700" />
                    <stop offset="100%" stopColor="#D4AF37" />
                  </linearGradient>
                  <clipPath id="heartPath">
                    <path d="M100 175C100 175 20 125 20 75C20 45 45 25 70 25C85 25 95 35 100 45C105 35 115 25 130 25C155 25 180 45 180 75C180 125 100 175 100 175Z" />
                  </clipPath>
                </defs>
                
                {/* Background Heart */}
                <path 
                  d="M100 175C100 175 20 125 20 75C20 45 45 25 70 25C85 25 95 35 100 45C105 35 115 25 130 25C155 25 180 45 180 75C180 125 100 175 100 175Z" 
                  fill="#FAF9F6"
                  stroke="#D4AF37"
                  strokeWidth="2"
                />

                {/* Liquid Fill with Wave Effect */}
                <g clipPath="url(#heartPath)">
                  <motion.g
                    initial={{ y: 200 }}
                    animate={{ y: [200, 25, 25, 200] }}
                    transition={{
                      duration: 4,
                      repeat: Infinity,
                      times: [0, 0.7, 0.9, 1],
                      ease: "easeInOut"
                    }}
                  >
                    {/* Wave Path */}
                    <motion.path
                      d="M0 20 Q 50 10, 100 20 T 200 20 V 200 H 0 Z"
                      fill="url(#goldGrad)"
                      animate={{
                        d: [
                          "M0 20 Q 50 10, 100 20 T 200 20 V 200 H 0 Z",
                          "M0 20 Q 50 30, 100 20 T 200 20 V 200 H 0 Z",
                          "M0 20 Q 50 10, 100 20 T 200 20 V 200 H 0 Z"
                        ]
                      }}
                      transition={{
                        duration: 2,
                        repeat: Infinity,
                        ease: "easeInOut"
                      }}
                    />
                    
                    {/* Sparkling Lights */}
                    {[...Array(12)].map((_, i) => (
                      <motion.circle
                        key={i}
                        r={Math.random() * 2 + 1}
                        fill="#FFFFFF"
                        initial={{ 
                          x: Math.random() * 160 + 20, 
                          y: Math.random() * 150 + 20,
                          opacity: 0 
                        }}
                        animate={{ 
                          opacity: [0, 0.8, 0],
                          scale: [0, 1, 0],
                          y: [null, "-=40"]
                        }}
                        transition={{
                          duration: 1.5 + Math.random(),
                          repeat: Infinity,
                          delay: Math.random() * 4,
                        }}
                      />
                    ))}
                  </motion.g>
                </g>
              </svg>
            </motion.div>
          </div>
          <div className="absolute -inset-10 bg-autumn-gold/10 rounded-full blur-3xl -z-10 animate-pulse" />
        </motion.div>
      </div>
    );
  }

  if (isSubmitted) {
    return (
      <div className="min-h-screen flex flex-col items-center justify-center p-6 text-center bg-autumn-cream relative overflow-hidden">
        {FallingLeaves}
        <AutumnScenery />
        <div className="fixed inset-0 bg-autumn-glow golden-glow pointer-events-none" />
        <motion.div 
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="glass-card p-12 rounded-[48px] shadow-2xl border-4 border-white max-w-md w-full relative z-10 space-y-8"
        >
          <div className="relative inline-block">
            <div className="w-24 h-24 bg-green-50 rounded-3xl flex items-center justify-center mx-auto">
              <CheckCircle2 className="w-14 h-14 text-green-600" />
            </div>
            <motion.div 
              animate={{ scale: [1, 1.2, 1] }}
              transition={{ repeat: Infinity, duration: 2 }}
              className="absolute -top-2 -right-2"
            >
              <Heart className="w-8 h-8 text-autumn-red fill-autumn-red" />
            </motion.div>
          </div>
          
          <div className="space-y-3">
            <h1 className="text-4xl font-bubble font-bold text-autumn-brown">Feedback Received!</h1>
            <p className="text-autumn-brown/60 font-medium leading-relaxed">
              Thank you for sharing your experience. We hope your autumn date was as magical as a falling leaf!
            </p>
          </div>

          <button 
            onClick={() => window.location.reload()}
            className="w-full py-5 autumn-gradient text-white rounded-2xl font-bold text-lg hover:opacity-90 transition-all shadow-xl shadow-autumn-orange/20 active:scale-95"
          >
            Start a New Journey
          </button>
        </motion.div>
      </div>
    );
  }

  const Header = () => (
    <header className="w-full max-w-md flex items-center justify-between py-2 px-6 relative z-10">
      <div className="flex items-center gap-3">
        <Logo size="small" />
      </div>
      <motion.div 
        whileHover={{ scale: 1.05 }}
        className="w-10 h-10 rounded-xl border-2 border-autumn-gold/30 overflow-hidden bg-white shadow-md flex items-center justify-center"
      >
        <img 
          src="/user_profile.jpg" 
          alt="User Profile" 
          className="w-full h-full object-cover"
          referrerPolicy="no-referrer"
        />
      </motion.div>
    </header>
  );

  const FilterBar = () => (
    <div className="fixed bottom-6 left-1/2 -translate-x-1/2 w-full max-w-[320px] z-50">
      <div className="flex items-center justify-around bg-white/70 backdrop-blur-xl rounded-full p-1.5 border border-white/50 shadow-lg shadow-autumn-brown/5">
        <button className="p-2.5 text-autumn-orange bg-white rounded-full shadow-sm transition-all active:scale-90">
          <Flame className="w-5 h-5" />
        </button>
        <button className="p-2.5 text-autumn-brown/40 hover:text-autumn-orange transition-all active:scale-90">
          <Filter className="w-5 h-5" />
        </button>
        <button className="p-2.5 text-autumn-brown/40 hover:text-autumn-orange transition-all active:scale-90">
          <MessageCircle className="w-5 h-5" />
        </button>
        <button className="p-2.5 text-autumn-brown/40 hover:text-autumn-orange transition-all active:scale-90">
          <Settings className="w-5 h-5" />
        </button>
      </div>
    </div>
  );

  if (isMatched) {
    const progress = ((INITIAL_TIME - timeLeft) / INITIAL_TIME) * 100;
    return (
      <div className="min-h-screen flex flex-col items-center bg-autumn-cream relative overflow-hidden">
        {FallingLeaves}
        <AutumnScenery />
        <div className="fixed inset-0 bg-autumn-glow golden-glow pointer-events-none" />
        <Header />
        <main className="flex-1 w-full max-w-md flex flex-col items-center justify-center p-6 relative z-10 -translate-y-4">
          <motion.div 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            className="glass-card p-10 rounded-[40px] shadow-2xl w-full text-center space-y-8 border-white/50"
          >
            <div className="relative inline-block">
              <motion.div
                animate={{ 
                  scale: [1, 1.1, 1],
                  filter: ["drop-shadow(0 0 0px rgba(241, 196, 15, 0))", "drop-shadow(0 0 20px rgba(241, 196, 15, 0.8))", "drop-shadow(0 0 0px rgba(241, 196, 15, 0))"]
                }}
                transition={{ repeat: Infinity, duration: 2 }}
                className="relative z-10"
              >
                <div className="w-32 h-32 rounded-full border-4 border-autumn-gold overflow-hidden shadow-2xl">
                  <img 
                    src={PROFILES[2].image} 
                    alt="The One" 
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </div>
              </motion.div>
              <div className="absolute -bottom-2 -right-2 z-20">
                <div className="bg-autumn-red p-2 rounded-full shadow-lg">
                  <Heart className="w-6 h-6 text-white fill-white" />
                </div>
              </div>
              <div className="absolute -inset-4 bg-autumn-gold/30 rounded-full blur-2xl -z-10 animate-pulse" />
            </div>
            
            <div className="space-y-2">
              <h2 className="text-4xl font-bubble font-bold text-autumn-brown">It's a Match!</h2>
              <p className="text-autumn-brown/60 font-medium italic">Your autumn date with "The One" is in progress...</p>
            </div>

            <div className="relative w-full py-10 space-y-6">
              <div className="flex items-center justify-between text-autumn-brown/50 text-xs font-bold uppercase tracking-widest px-2">
                <span className="bg-white/50 px-2 py-1 rounded-md">Start</span>
                <div className="flex items-center gap-2 text-autumn-orange bg-white/80 px-3 py-1.5 rounded-full shadow-sm">
                  <Timer className="w-4 h-4" />
                  <span className="font-mono text-lg">{formatTime(timeLeft)}</span>
                </div>
                <span className="bg-white/50 px-2 py-1 rounded-md">End</span>
              </div>
              
              <div className="relative h-6 bg-autumn-brown/10 rounded-full overflow-visible border-4 border-white/80 shadow-inner">
                {/* Progress Line */}
                <motion.div 
                  className="absolute top-0 left-0 h-full autumn-gradient rounded-full shadow-lg"
                  animate={{ width: `${progress}%` }}
                  transition={{ type: "spring", bounce: 0, duration: 0.8 }}
                />
                
                {/* Shaking Moving Heart */}
                <motion.div
                  className="absolute top-1/2 -translate-y-1/2 z-20"
                  animate={{ 
                    left: `${progress}%`,
                    x: "-50%",
                    rotate: [0, -15, 15, -15, 15, 0]
                  }}
                  transition={{ 
                    left: { type: "spring", bounce: 0.1, duration: 0.8 },
                    rotate: { repeat: Infinity, duration: 0.6, ease: "easeInOut" }
                  }}
                >
                  <div className="relative">
                    <Heart className="w-12 h-12 text-autumn-red fill-autumn-red drop-shadow-xl" />
                    <div className="absolute -inset-2 bg-autumn-red/20 rounded-full blur-lg -z-10" />
                  </div>
                </motion.div>
              </div>
              
              <div className="text-center">
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-autumn-brown/30">Date Progress</span>
              </div>
            </div>

            {/* Time Adjustment Controls */}
            <div className="grid grid-cols-2 gap-4">
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-autumn-brown/40 block">Add Time</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setTimeLeft(prev => prev + 3600)}
                    className="flex-1 py-3 bg-white text-autumn-brown rounded-2xl text-xs font-bold hover:bg-autumn-orange hover:text-white transition-all shadow-sm active:scale-95"
                  >
                    +1h
                  </button>
                  <button 
                    onClick={() => setTimeLeft(prev => prev + 600)}
                    className="flex-1 py-3 bg-white text-autumn-brown rounded-2xl text-xs font-bold hover:bg-autumn-orange hover:text-white transition-all shadow-sm active:scale-95"
                  >
                    +10m
                  </button>
                </div>
              </div>
              <div className="space-y-3">
                <span className="text-[10px] font-bold uppercase tracking-widest text-autumn-brown/40 block">Reduce Time</span>
                <div className="flex gap-2">
                  <button 
                    onClick={() => setTimeLeft(prev => Math.max(0, prev - 3600))}
                    className="flex-1 py-3 bg-white text-autumn-brown/40 rounded-2xl text-xs font-bold hover:bg-gray-100 transition-all shadow-sm active:scale-95"
                  >
                    -1h
                  </button>
                  <button 
                    onClick={() => setTimeLeft(prev => Math.max(0, prev - 600))}
                    className="flex-1 py-3 bg-white text-autumn-brown/40 rounded-2xl text-xs font-bold hover:bg-gray-100 transition-all shadow-sm active:scale-95"
                  >
                    -10m
                  </button>
                </div>
              </div>
            </div>

            <button 
              onClick={fastForward}
              className="flex items-center justify-center gap-3 w-full py-5 autumn-gradient text-white rounded-[24px] font-bold hover:opacity-90 transition-all active:scale-[0.98] shadow-xl shadow-autumn-orange/30 text-lg"
            >
              <FastForward className="w-6 h-6" />
              Fast Forward Date
            </button>
          </motion.div>
        </main>

        <AnimatePresence>
          {showRatingModal && (
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-autumn-brown/40 backdrop-blur-md flex items-center justify-center p-6 z-50"
            >
              <motion.div 
                initial={{ scale: 0.9, y: 20 }}
                animate={{ scale: 1, y: 0 }}
                className="bg-white p-10 rounded-[40px] shadow-2xl border-4 border-autumn-orange max-w-sm w-full text-center"
              >
                <h3 className="text-3xl font-bubble font-bold text-autumn-brown mb-8">How was your date?</h3>
                <div className="flex justify-center gap-3 mb-10">
                  {[1, 2, 3, 4, 5].map((star) => (
                    <button
                      key={star}
                      onClick={() => setRating(star)}
                      className="transition-all hover:scale-125 active:scale-90"
                    >
                      <Star 
                        className={`w-12 h-12 ${rating >= star ? 'text-autumn-gold fill-autumn-gold drop-shadow-md' : 'text-gray-200'}`} 
                      />
                    </button>
                  ))}
                </div>
                <button
                  disabled={rating === 0}
                  onClick={() => setIsSubmitted(true)}
                  className={`w-full py-5 rounded-2xl font-bold text-lg transition-all ${
                    rating > 0 ? 'autumn-gradient text-white shadow-lg shadow-autumn-orange/20' : 'bg-gray-100 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  Submit Rating
                </button>
              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    );
  }

  return (
    <div className="min-h-screen flex flex-col items-center bg-autumn-cream relative overflow-hidden">
      {FallingLeaves}
      <AutumnScenery />
      <div className="fixed inset-0 bg-autumn-glow golden-glow pointer-events-none" />
      <Header />

      <main className="flex-1 w-full max-w-md relative flex flex-col items-center justify-center p-6 z-10 -translate-y-8">
        <AnimatePresence mode="wait">
          <motion.div
            key={currentIndex}
            initial={{ scale: 0.9, opacity: 0, y: 20 }}
            animate={{ scale: 1, opacity: 1, y: 0 }}
            exit={{ x: showRejected ? 500 : -500, opacity: 0, rotate: showRejected ? 30 : -30 }}
            transition={{ type: 'spring', stiffness: 200, damping: 25 }}
            className="relative w-full aspect-[3/4] bg-white rounded-[48px] shadow-2xl overflow-hidden border-[12px] border-white group"
          >
            <img 
              src={PROFILES[currentIndex].image} 
              alt={PROFILES[currentIndex].name}
              className="w-full h-full object-cover transition-transform duration-700 group-hover:scale-105"
              referrerPolicy="no-referrer"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent" />
            
            <div className="absolute bottom-10 left-10 right-10 text-white pointer-events-none">
              <motion.div 
                initial={{ y: 20, opacity: 0 }}
                animate={{ y: 0, opacity: 1 }}
                transition={{ delay: 0.2 }}
                className="text-white"
              >
                <h2 className="text-2xl font-cinzel font-bold tracking-[0.2em] uppercase">{PROFILES[currentIndex].name}</h2>
                <p className="text-xs font-cinzel font-bold tracking-[0.1em] opacity-70 mt-1">{PROFILES[currentIndex].age}</p>
                <p className="text-[10px] font-medium opacity-60 mt-2 leading-relaxed max-w-[180px] uppercase tracking-widest">{PROFILES[currentIndex].bio}</p>
              </motion.div>
            </div>

            {showRejected && (
              <motion.div 
                initial={{ opacity: 0, scale: 0.5 }}
                animate={{ opacity: 1, scale: 1 }}
                className="absolute inset-0 flex items-center justify-center bg-autumn-red/30 backdrop-blur-[4px] z-30"
              >
                <div className="bg-white px-10 py-5 rounded-3xl border-4 border-autumn-red transform -rotate-12 shadow-2xl">
                  <span className="text-5xl font-black text-autumn-red uppercase tracking-tighter">Rejected!</span>
                </div>
              </motion.div>
            )}
          </motion.div>
        </AnimatePresence>

        {/* Swipe Buttons Below Profile */}
        <div className="flex justify-center gap-8 mt-2 z-20">
          <motion.button
            whileHover={{ scale: 1.1, rotate: -5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleSwipe('left')}
            className="w-16 h-16 flex items-center justify-center bg-white rounded-2xl shadow-xl border border-autumn-gold/20 text-red-500 hover:bg-red-50 transition-all"
          >
            <X className="w-8 h-8" />
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.1, rotate: 5 }}
            whileTap={{ scale: 0.9 }}
            onClick={() => handleSwipe('right')}
            className="w-16 h-16 flex items-center justify-center bg-white rounded-2xl shadow-xl border border-autumn-gold/20 text-autumn-orange hover:bg-autumn-gold/10 transition-all"
          >
            <Heart className="w-8 h-8 fill-current" />
          </motion.button>
        </div>
      </main>

      <FilterBar />

      <footer className="py-8 text-autumn-brown/40 text-xs font-bold uppercase tracking-[0.3em] relative z-10">
        Autumn Love Hub
      </footer>
    </div>
  );
}
