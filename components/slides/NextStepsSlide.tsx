import React from 'react';
import { SlideProps } from '../../types';
import { Calendar, Eye, Users } from 'lucide-react';

export const NextStepsSlide: React.FC<SlideProps> = () => {
  return (
    <div className="w-full max-w-5xl">
      <div className="text-center mb-12">
        <h2 className="text-2xl font-serif text-slate-300 mb-2">
           下一步选择菜单
        </h2>
        <p className="text-slate-500 text-sm">
           展示橱窗 · 真实呈现
        </p>
      </div>

      <div className="grid md:grid-cols-3 gap-6">
        <Option 
           icon={<Eye size={24} />}
           title="Option A"
           header="课堂观摩 + 咨询"
           desc="20分钟深度交流，看真实课堂：孩子怎么动手、老师怎么示范。"
           highlight
        />
        <Option 
           icon={<Users size={24} />}
           title="Option B"
           header="周六体验课"
           desc="带孩子亲身体验一次 DaddyHome 的教学环境（若有排期）。"
        />
        <Option 
           icon={<Calendar size={24} />}
           title="Option C"
           header="Parent Day 观察者"
           desc="加入下月第二个周六的 Parent Day 观察名单。"
        />
      </div>

      <div className="mt-12 p-6 bg-slate-800/30 rounded-xl text-center border border-slate-700/50">
         <p className="text-slate-400 text-sm italic">
           “我建议你们不要只听我讲，来园里看一次真实课堂，更容易判断适不适合你们家。”
         </p>
      </div>
    </div>
  );
};

const Option = ({ icon, title, header, desc, highlight }: any) => (
  <div className={`p-8 rounded-xl border flex flex-col items-center text-center transition-all duration-300 hover:-translate-y-1 ${highlight ? 'bg-slate-800 border-amber-500/50 shadow-xl shadow-amber-900/10' : 'bg-slate-900 border-slate-800 hover:bg-slate-800'}`}>
     <div className={`p-3 rounded-full mb-4 ${highlight ? 'bg-amber-500 text-slate-900' : 'bg-slate-800 text-slate-400'}`}>
       {icon}
     </div>
     <div className="text-xs font-bold tracking-widest text-slate-500 mb-2">{title}</div>
     <h3 className={`text-lg font-bold mb-4 ${highlight ? 'text-white' : 'text-slate-200'}`}>{header}</h3>
     <p className="text-slate-400 text-sm leading-relaxed">
       {desc}
     </p>
  </div>
);