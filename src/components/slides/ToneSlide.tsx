import React from 'react';
import { SlideProps } from '../../types';
import { Shield, MessageCircle, Heart, UserX, Gavel } from 'lucide-react';

export const ToneSlide: React.FC<SlideProps> = () => {
  return (
    <div className="w-full max-w-6xl">
      <div className="text-center mb-16">
        <h2 className="text-3xl md:text-5xl font-serif font-bold mb-6">
          父亲不是“第二个妈妈”
        </h2>
        <p className="text-slate-400 text-lg max-w-2xl mx-auto">
          我们做的不是让孩子多学一点，而是让孩子在真实生活里建立秩序、自信与关系；
          <br/>而<span className="text-white font-bold border-b border-amber-500">父亲在这件事上不可替代</span>。
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
        {/* Anti-patterns */}
        <div className="col-span-1 md:col-span-3 grid grid-cols-2 gap-4 mb-8 md:hidden">
             <div className="flex items-center gap-3 p-4 bg-red-900/10 border border-red-900/30 rounded-lg text-red-200">
                <UserX size={20} /> 不是隐形人
             </div>
             <div className="flex items-center gap-3 p-4 bg-red-900/10 border border-red-900/30 rounded-lg text-red-200">
                <Gavel size={20} /> 不是执法者
             </div>
        </div>

        {/* The 3 Pillars */}
        <Card 
          icon={<MessageCircle size={32} />}
          title="嘴：命名"
          desc="你说的话，定义了孩子的自我认知"
          color="text-blue-400"
          bg="bg-blue-900/10"
          border="border-blue-900/30"
        />
        <Card 
          icon={<Shield size={32} />}
          title="手：界限与冒险"
          desc="带孩子去妈妈不敢去的地方，守住底线"
          color="text-amber-500"
          bg="bg-amber-900/10"
          border="border-amber-900/30"
        />
        <Card 
          icon={<Heart size={32} />}
          title="心：情绪容器"
          desc="成熟不是没情绪，是愿意修复"
          color="text-rose-400"
          bg="bg-rose-900/10"
          border="border-rose-900/30"
        />
      </div>

       <div className="mt-12 text-center">
        <span className="inline-block px-6 py-2 rounded-full bg-slate-800 text-slate-300 text-sm">
          今天不是评审爸爸，是帮爸爸“往前跨半步”
        </span>
      </div>
    </div>
  );
};

const Card = ({ icon, title, desc, color, bg, border }: any) => (
  <div className={`p-8 rounded-2xl border ${border} ${bg} backdrop-blur-sm flex flex-col items-center text-center hover:scale-105 transition-transform duration-300`}>
    <div className={`p-4 rounded-full bg-slate-900/50 mb-6 ${color}`}>
      {icon}
    </div>
    <h3 className={`text-xl font-bold mb-3 ${color}`}>{title}</h3>
    <p className="text-slate-400 leading-relaxed">
      {desc}
    </p>
  </div>
);