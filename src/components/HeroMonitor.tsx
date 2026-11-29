'use client';

import { useRef } from 'react';
import { Camera, ScanEye } from 'lucide-react';
import { CameraScene } from './DemoPanel';
import { useInViewport } from './useInViewport';

export function HeroMonitor({ motionAllowed }: { motionAllowed: boolean }) {
  const ref = useRef<HTMLDivElement>(null);
  const visible = useInViewport(ref);
  return <div className="hero-side hero-monitor" ref={ref} data-demo-running={visible && motionAllowed}>
    <div className="hero-orbits" aria-hidden="true"><div className="orbit-ring orbit-ring-one"/><div className="orbit-ring orbit-ring-two"/><div className="orbit-ring orbit-ring-three"/></div>
    <div className="hero-camera-frame">
      <div className="hero-camera-heading"><span><ScanEye size={17}/> PENDIENTE</span><span>DEMO ILUSTRATIVA</span></div>
      <CameraScene/>
      <div className="hero-camera-footer"><Camera size={14}/><span>Un comercio. Un área importante.</span></div>
    </div>
    <p className="hero-monitor-caption">De lo que graba tu cámara a lo que necesitas revisar.</p>
  </div>;
}
