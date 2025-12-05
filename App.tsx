import React, { useState, Suspense } from 'react';
import { DemoScene } from './components/DemoScene';
import { Dashboard } from './components/Dashboard';
import { DemoSection } from './types';
import { Loader2 } from 'lucide-react';

export default function App() {
  const [section, setSection] = useState<DemoSection>(DemoSection.INTRO);

  return (
    <div className="relative w-full h-screen bg-slate-950 overflow-hidden text-white selection:bg-helios-500 selection:text-black">
      {/* 3D Background Layer */}
      <Suspense fallback={
        <div className="absolute inset-0 flex items-center justify-center text-helios-500 bg-slate-950">
          <Loader2 className="animate-spin w-8 h-8" />
        </div>
      }>
        <DemoScene section={section} />
      </Suspense>

      {/* UI Overlay Layer */}
      <Dashboard section={section} setSection={setSection} />
      
      {/* Cinematic Vignette */}
      <div className="absolute inset-0 pointer-events-none bg-[radial-gradient(circle_at_center,transparent_0%,rgba(2,6,23,0.6)_100%)] z-1" />
    </div>
  );
}