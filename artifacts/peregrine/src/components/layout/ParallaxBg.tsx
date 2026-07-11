import React, { useRef } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

interface ParallaxBgProps {
  src: string;
  opacity?: number;
  className?: string;
  overlay?: string;
  intensity?: number;
}

export function ParallaxBg({ 
  src, 
  opacity = 0.15, 
  className = "", 
  overlay = "bg-secondary", 
  intensity = 15 
}: ParallaxBgProps) {
  const ref = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start end", "end start"]
  });
  
  const y = useTransform(scrollYProgress, [0, 1], [`-${intensity}%`, `${intensity}%`]);

  return (
    <div ref={ref} className={`absolute inset-0 z-0 overflow-hidden pointer-events-none ${className}`}>
      <div className={`absolute inset-0 z-10 ${overlay}`} />
      <div className="absolute inset-0 z-20 bg-noise opacity-30 mix-blend-overlay" />
      <motion.img 
        src={src} 
        style={{ y, opacity }} 
        className="absolute inset-0 w-full h-full object-cover scale-[1.3] transform-gpu" 
        alt=""
        aria-hidden="true"
      />
    </div>
  );
}