import React from 'react';
import { SlideProps } from '../../types';
import { Target, Clock, MessageSquareOff } from 'lucide-react';

export const RulesSlide: React.FC<SlideProps> = () => {
  return (
    <div className="w-full max-w-5xl grid grid-cols-1 md:grid-cols-2 gap-16 items-center">
      <div className="space-y-6">
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white leading-tight">
          不讲宏大理论，<br/>
          只做三件事。
        </h2>
        <div className="space-y-4 pt-4">
          <GoalItem number="01" text="看见父亲的位置" />
          <GoalItem number="02" text="找到一个可执行的改变" />
          <GoalItem number="03" text="把它写下来带回家" />
        </div>
      </div>

      <div className="bg-slate-900/50 border border-slate-800 p-8 rounded-2xl space-y-8 backdrop-blur-sm">
        <h3 className="text-xl font-bold text-amber-500 uppercase tracking-widest">
          沙龙规则
        </h3>
        
        <div className="space-y-6">
          <div className="flex items-start gap-4">
            <div className="p-3 bg-slate-800 rounded-lg text-amber-500">
              <Clock size={24} />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">40秒原则</h4>
              <p className="text-slate-400 text-sm">每人发言不超过40秒，保持锋利。</p>
            </div>
          </div>

          <div className="flex items-start gap-4">
            <div className="p-3 bg-slate-800 rounded-lg text-amber-500">
              <MessageSquareOff size={24} />
            </div>
            <div>
              <h4 className="text-lg font-semibold text-white">不评判</h4>
              <p className="text-slate-400 text-sm">只描述事实，不给建议，不带偏见。</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

const GoalItem = ({ number, text }: { number: string, text: string }) => (
  <div className="flex items-center gap-6 group">
    <span className="text-3xl font-serif font-bold text-slate-700 group-hover:text-amber-500 transition-colors">{number}</span>
    <span className="text-xl text-slate-300 group-hover:text-white transition-colors">{text}</span>
  </div>
);