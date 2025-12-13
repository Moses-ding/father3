import React from 'react';
import { SlideProps } from '../../types';
import { Heart, Pause, MicOff, Wrench } from 'lucide-react';

export const HeartSlide: React.FC<SlideProps> = () => {
  return (
    <div className="w-full max-w-5xl">
       <div className="text-center mb-16">
        <div className="text-rose-400 font-mono text-sm tracking-wider mb-4">PART 03</div>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white mb-4">
          父亲的心：<span className="text-rose-400">情绪容器</span>
        </h2>
        <p className="text-slate-400">(忙碌爸爸最需要)</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 relative">
        {/* Connecting Line */}
        <div className="hidden md:block absolute top-1/2 left-0 w-full h-1 bg-slate-800 -z-10 -translate-y-1/2"></div>

        <Step 
          icon={<Pause size={24} />}
          title="停 10 秒"
          desc="物理暂停，切断情绪风暴"
          step="01"
        />
        <Step 
          icon={<MicOff size={24} />}
          title="说“由于...”"
          desc="我现在需要冷静一下"
          step="02"
        />
        <Step 
          icon={<Wrench size={24} />}
          title="事后修复"
          desc="不用长讲，贵在可执行"
          step="03"
        />
      </div>

      <div className="mt-16 text-center">
        <blockquote className="text-2xl md:text-3xl font-serif italic text-white leading-relaxed">
          “成熟不是没情绪，<br/>
          是愿意<span className="text-rose-400 underline decoration-rose-400/30 underline-offset-8">修复</span>。”
        </blockquote>
      </div>
    </div>
  );
};

const Step = ({ icon, title, desc, step }: any) => (
  <div className="bg-slate-900 border border-slate-700 p-8 rounded-xl flex flex-col items-center text-center hover:-translate-y-2 transition-transform duration-300">
    <div className="w-12 h-12 rounded-full bg-rose-500/10 text-rose-400 flex items-center justify-center mb-6">
      {icon}
    </div>
    <div className="text-xs font-mono text-slate-500 mb-2">STEP {step}</div>
    <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
    <p className="text-slate-400 text-sm">{desc}</p>
  </div>
);