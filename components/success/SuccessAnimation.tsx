"use client";

import { useEffect, useState } from "react";

interface Particle {
  id: number;
  x: number;
  color: string;
  delay: number;
  duration: number;
  size: number;
}

const COLORS = ["#10b981", "#3b82f6", "#f59e0b", "#ef4444", "#8b5cf6", "#ec4899"];

export default function SuccessAnimation() {
  const [particles, setParticles] = useState<Particle[]>([]);
  const [showCheck, setShowCheck] = useState(false);

  useEffect(() => {
    const newParticles: Particle[] = Array.from({ length: 60 }, (_, i) => ({
      id: i,
      x: Math.random() * 100,
      color: COLORS[Math.floor(Math.random() * COLORS.length)],
      delay: Math.random() * 0.8,
      duration: 1.5 + Math.random() * 1,
      size: 6 + Math.random() * 8,
    }));
    setParticles(newParticles);
    setTimeout(() => setShowCheck(true), 100);
  }, []);

  return (
    <div className="relative flex items-center justify-center w-32 h-32">
      {/* Confetti particles */}
      {particles.map((p) => (
        <div
          key={p.id}
          className="absolute rounded-sm"
          style={{
            left: `${p.x}%`,
            top: 0,
            width: p.size,
            height: p.size,
            backgroundColor: p.color,
            animation: `confetti-fall ${p.duration}s ease-in ${p.delay}s forwards`,
            transform: `rotate(${Math.random() * 360}deg)`,
          }}
        />
      ))}

      {/* Success circle */}
      <div
        className="w-24 h-24 bg-emerald-50 rounded-full border-2 border-emerald-100 flex items-center justify-center transition-all duration-500"
        style={{
          transform: showCheck ? "scale(1)" : "scale(0)",
          opacity: showCheck ? 1 : 0,
        }}
      >
        <svg
          className="w-12 h-12 text-emerald-500"
          fill="none"
          viewBox="0 0 24 24"
          stroke="currentColor"
          style={{
            strokeDasharray: 100,
            strokeDashoffset: showCheck ? 0 : 100,
            transition: "stroke-dashoffset 0.6s ease 0.3s",
          }}
        >
          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
        </svg>
      </div>

      <style>{`
        @keyframes confetti-fall {
          0% { transform: translateY(-20px) rotate(0deg); opacity: 1; }
          100% { transform: translateY(200px) rotate(720deg); opacity: 0; }
        }
      `}</style>
    </div>
  );
}
