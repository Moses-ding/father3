import React from 'react';
import { ChevronLeft, ChevronRight, Clock } from 'lucide-react';

interface LayoutProps {
  children: React.ReactNode;
  currentSlide: number;
  totalSlides: number;
  title?: string;
  time?: string;
  onNext: () => void;
  onPrev: () => void;
}

export const Layout: React.FC<LayoutProps> = ({ 
  children, 
  currentSlide, 
  totalSlides, 
  title, 
  time,
  onNext, 
  onPrev 
}) => {
  const progress = ((currentSlide + 1) / totalSlides) * 100;

  return (
    <div className="h-screen w-screen flex flex-col relative overflow-hidden bg-slate-950 text-slate-100 selection:bg-amber-500 selection:text-white">
      {/* Background Ambience */}
      <div className="absolute top-0 left-0 w-full h-full overflow-hidden z-0 opacity-20 pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-blue-900 blur-[120px]"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-amber-900 blur-[120px]"></div>
      </div>

      {/* Header */}
      <header className="relative z-10 w-full px-12 py-6 flex justify-between items-center opacity-60 hover:opacity-100 transition-opacity">
        <div className="text-sm font-semibold tracking-widest uppercase text-amber-500">
          DaddyHome Salon
        </div>
        <div className="flex items-center gap-4 text-sm font-mono text-slate-400">
          {time && (
            <span className="flex items-center gap-2 bg-slate-800/50 px-3 py-1 rounded-full">
              <Clock size={14} /> {time}
            </span>
          )}
          <span>{currentSlide + 1} / {totalSlides}</span>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="relative z-10 flex-1 flex flex-col justify-center items-center px-8 md:px-24 max-w-7xl mx-auto w-full">
        {children}
      </main>

      {/* Footer / Navigation Hint */}
      <footer className="relative z-10 w-full px-12 py-8 flex justify-between items-center text-slate-500">
        <button 
          onClick={onPrev}
          disabled={currentSlide === 0}
          className="p-2 rounded-full hover:bg-white/10 transition-colors disabled:opacity-0"
        >
          <ChevronLeft size={32} />
        </button>
        
        <div className="text-xs tracking-widest opacity-30 hidden md:block">
          USE ARROW KEYS TO NAVIGATE
        </div>

        <button 
          onClick={onNext}
          disabled={currentSlide === totalSlides - 1}
          className="p-2 rounded-full hover:bg-white/10 transition-colors disabled:opacity-0"
        >
          <ChevronRight size={32} />
        </button>
      </footer>

      {/* Progress Bar */}
      <div className="absolute bottom-0 left-0 w-full h-1 bg-slate-800 z-50">
        <div 
          className="h-full bg-amber-500 transition-all duration-500 ease-out"
          style={{ width: `${progress}%` }}
        />
      </div>
    </div>
  );
};