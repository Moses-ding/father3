import React, { useState, useEffect } from 'react';
import { SlideProps } from '../../types';
import { Eye, EyeOff, Sparkles } from 'lucide-react';

export const IcebreakerSlide: React.FC<SlideProps> = () => {
  const [step, setStep] = useState<'intro' | 'timer' | 'share'>('intro');
  const [timeLeft, setTimeLeft] = useState(5);

  useEffect(() => {
    let interval: any;
    if (step === 'timer' && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft((prev) => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setStep('share');
    }
    return () => clearInterval(interval);
  }, [step, timeLeft]);

  return (
    <div className="text-center max-w-4xl mx-auto space-y-12">
      {step === 'intro' && (
        <div className="space-y-8 animate-fade-in">
          <div className="inline-flex items-center justify-center p-4 bg-amber-500/10 rounded-full text-amber-500 mb-6">
            <Sparkles size={32} />
          </div>
          <h2 className="text-4xl md:text-5xl font-serif font-bold">
            童年里的“爸爸心象”
          </h2>
          <p className="text-xl text-slate-400">
            不用思考，只用直觉。
          </p>
          <button 
            onClick={() => setStep('timer')}
            className="px-8 py-3 bg-slate-100 text-slate-900 font-bold rounded-lg hover:bg-white transition-colors"
          >
            开始闭眼 5秒
          </button>
        </div>
      )}

      {step === 'timer' && (
        <div className="flex flex-col items-center justify-center space-y-8 animate-pulse">
          <EyeOff size={64} className="text-slate-500" />
          <div className="text-9xl font-serif font-bold text-white tabular-nums">
            {timeLeft}
          </div>
          <p className="text-slate-400">你记得爸爸最常出现的画面是什么？</p>
        </div>
      )}

      {step === 'share' && (
        <div className="space-y-8 animate-fade-in-up">
           <div className="inline-flex items-center justify-center p-4 bg-emerald-500/10 rounded-full text-emerald-500 mb-6">
            <Eye size={32} />
          </div>
          <h2 className="text-4xl font-serif font-bold">
            请睁开眼
          </h2>
          <div className="p-8 border border-slate-700 rounded-xl bg-slate-800/30">
            <p className="text-2xl text-slate-200 leading-relaxed italic font-serif">
              "谢谢你真实。<br/>
              我听见里面有温暖，也有一点酸。"
            </p>
          </div>
          <p className="text-sm text-slate-500 uppercase tracking-widest">
             邀请 2-3 人一句话分享
          </p>
        </div>
      )}
    </div>
  );
};