import React from 'react';
import { SlideProps } from '../../types';
import { ArrowRight } from 'lucide-react';

export const IntroSlide: React.FC<SlideProps> = ({ onNext }) => {
  return (
    <div className="text-center space-y-8 animate-fade-in-up">
      <div className="inline-block px-4 py-1 border border-amber-500/50 rounded-full text-amber-500 text-sm tracking-[0.2em] font-medium mb-4">
        60 MINUTES ESSENCE
      </div>
      
      <h1 className="text-6xl md:text-8xl font-serif font-bold tracking-tight text-white mb-2">
        父职 <span className="text-amber-500">.</span>
      </h1>
      <h2 className="text-2xl md:text-3xl font-light text-slate-300 tracking-wide">
        看见父亲的位置
      </h2>

      <div className="h-px w-32 bg-gradient-to-r from-transparent via-slate-500 to-transparent mx-auto my-12" />

      <p className="text-slate-400 max-w-xl mx-auto leading-relaxed">
        更锋利、更真实、更适合忙碌父亲。<br/>
        嘴、手、心。
      </p>

      <div className="pt-12">
        <button 
          onClick={onNext}
          className="group flex items-center gap-3 mx-auto text-lg font-medium hover:text-amber-400 transition-colors"
        >
          Start Session <ArrowRight className="group-hover:translate-x-1 transition-transform" />
        </button>
      </div>
    </div>
  );
};