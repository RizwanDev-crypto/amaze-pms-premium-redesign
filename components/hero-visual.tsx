"use client";

import { useEffect, useRef } from "react";

export function HeroVisual() {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const node = ref.current;
    if (!node || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const handlePointer = (event: PointerEvent) => {
      const rect = node.getBoundingClientRect();
      const x = (event.clientX - rect.left) / rect.width - 0.5;
      const y = (event.clientY - rect.top) / rect.height - 0.5;
      node.style.setProperty("--rx", `${-y * 7}deg`);
      node.style.setProperty("--ry", `${x * 9}deg`);
      node.style.setProperty("--mx", `${50 + x * 25}%`);
      node.style.setProperty("--my", `${50 + y * 25}%`);
    };
    const reset = () => {
      node.style.setProperty("--rx", "0deg");
      node.style.setProperty("--ry", "0deg");
    };
    node.addEventListener("pointermove", handlePointer);
    node.addEventListener("pointerleave", reset);
    return () => {
      node.removeEventListener("pointermove", handlePointer);
      node.removeEventListener("pointerleave", reset);
    };
  }, []);

  return (
    <div className="hero-visual" ref={ref} aria-label="Abstract property operations dashboard illustration">
      <div className="visual-glow" />
      <div className="visual-stage">
        <svg className="building-art" viewBox="0 0 620 620" role="img" aria-label="Modern managed property illustration">
          <defs>
            <linearGradient id="tower" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0" stopColor="#183954" />
              <stop offset="1" stopColor="#07151f" />
            </linearGradient>
            <linearGradient id="glass" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0" stopColor="#8dfde9" stopOpacity=".52" />
              <stop offset="1" stopColor="#27d2e0" stopOpacity=".08" />
            </linearGradient>
            <filter id="softGlow">
              <feGaussianBlur stdDeviation="12" result="blur" />
              <feMerge><feMergeNode in="blur"/><feMergeNode in="SourceGraphic"/></feMerge>
            </filter>
          </defs>
          <circle cx="310" cy="310" r="255" fill="none" stroke="#76fbd6" strokeOpacity=".09" />
          <circle cx="310" cy="310" r="205" fill="none" stroke="#67dff0" strokeOpacity=".09" strokeDasharray="6 14" />
          <path d="M79 472 310 335l231 137-231 133Z" fill="#07141c" stroke="#70f9d6" strokeOpacity=".2" />
          <path d="M172 432V169l138-80v326Z" fill="url(#tower)" stroke="#66e9e1" strokeOpacity=".3" />
          <path d="M310 415V89l139 80v263Z" fill="#0b2230" stroke="#66e9e1" strokeOpacity=".24" />
          <path d="M206 412V204l104-60v271Z" fill="url(#glass)" opacity=".75" />
          <path d="M310 415V144l104 60v208Z" fill="url(#glass)" opacity=".45" />
          {[235,279,323,367].map((y) => (
            <g key={y} opacity=".72">
              <path d={`M190 ${y} 298 ${y-62}`} stroke="#a9fff2" strokeOpacity=".36" />
              <path d={`M322 ${y-62} 431 ${y}`} stroke="#a9fff2" strokeOpacity=".28" />
            </g>
          ))}
          {[228,264,300,336,372].map((y, i) => (
            <g key={y}>
              <rect x="224" y={y} width="20" height="11" rx="3" fill="#8effe4" opacity={i % 2 ? .38 : .82} filter="url(#softGlow)" />
              <rect x="264" y={y-23} width="20" height="11" rx="3" fill="#8effe4" opacity={i % 2 ? .78 : .32} />
              <rect x="337" y={y-23} width="20" height="11" rx="3" fill="#69dfed" opacity={i % 2 ? .28 : .75} />
              <rect x="377" y={y} width="20" height="11" rx="3" fill="#69dfed" opacity={i % 2 ? .7 : .25} />
            </g>
          ))}
          <path d="M122 472 310 580l188-108" fill="none" stroke="#6dffe0" strokeOpacity=".25" strokeDasharray="5 12" />
          <circle cx="104" cy="425" r="6" fill="#7bffe0" />
          <circle cx="519" cy="425" r="6" fill="#54dfee" />
          <circle cx="310" cy="63" r="6" fill="#7bffe0" />
        </svg>

        <div className="floating-card card-status">
          <span className="pulse-dot" />
          <div><small>Network status</small><strong>All systems active</strong></div>
        </div>
        <div className="floating-card card-score">
          <small>Service quality</small>
          <div className="score-row"><strong>98.4%</strong><span>↗ 4.8%</span></div>
          <div className="mini-bars"><i/><i/><i/><i/><i/><i/></div>
        </div>
        <div className="floating-card card-sites">
          <div className="mini-orbit"><span/><span/><span/></div>
          <div><strong>20M+</strong><small>sq. ft. managed</small></div>
        </div>
      </div>
    </div>
  );
}
