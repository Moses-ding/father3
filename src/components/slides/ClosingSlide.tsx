import React, { useState } from 'react';
import { SlideProps } from '../../types';
import { CheckCircle2, Circle } from 'lucide-react';

export const ClosingSlide: React.FC<SlideProps> = () => {
  const [selected, setSelected] = useState<number | null>(null);

  const actions = [
    { id: 1, type: "嘴", text: "今晚对孩子说的一句话" },
    { id: 2, type: "手", text: "本周一次无屏幕陪伴30分钟" },
    { id: 3, type: "心", text: "一个家庭小仪式" }
  ];

  return (
    <div className="w-full max-w-4xl">
      <div className="text-center mb-10">
        <h2 className="text-3xl font-serif font-bold text-white mb-2">
          父职行动卡
        </h2>
        <p className="text-slate-400">只选 1 条，避免压力。</p>
      </div>

      <div className="grid gap-4 mb-12">
        {actions.map((action) => (
          <div 
            key={action.id}
            onClick={() => setSelected(action.id)}
            className={`p-6 rounded-xl border flex items-center justify-between cursor-pointer transition-all ${
              selected === action.id 
                ? 'bg-amber-600 border-amber-500 text-white shadow-lg shadow-amber-900/50' 
                : 'bg-slate-800 border-slate-700 text-slate-300 hover:bg-slate-700'
            }`}
          >
            <div className="flex items-center gap-4">
              <span className={`px-2 py-1 rounded text-xs font-bold ${selected === action.id ? 'bg-white/20' : 'bg-slate-900'}`}>
                {action.type}
              </span>
              <span className="text-lg font-medium">{action.text}</span>
            </div>
            {selected === action.id ? <CheckCircle2 size={24} /> : <Circle size={24} className="text-slate-600" />}
          </div>
        ))}
      </div>

      <div className="text-center space-y-8 animate-fade-in">
        <div className="h-px w-full bg-slate-800 mb-8" />
        <p className="text-3xl md:text-5xl font-serif font-bold text-transparent bg-clip-text bg-gradient-to-r from-amber-200 to-amber-500 leading-tight">
          “爸爸往前跨半步，<br/>
          孩子的人生就会不一样。”
        </p>
        <p className="text-sm text-slate-500 uppercase tracking-widest pt-8">
          — DaddyHome —
        </p>
      </div>
    </div>
  );
};