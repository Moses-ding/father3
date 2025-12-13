import React, { useState } from 'react';
import { SlideProps } from '../../types';
import { ShieldAlert, Hand } from 'lucide-react';

export const HandSlide: React.FC<SlideProps> = () => {
  const [revealed, setRevealed] = useState(false);

  return (
    <div className="w-full max-w-5xl">
       <div className="text-center mb-12">
        <div className="text-amber-500 font-mono text-sm tracking-wider mb-4">PART 02</div>
        <h2 className="text-4xl md:text-5xl font-serif font-bold text-white">
          父亲的手：<span className="text-amber-500">界限与护卫</span>
        </h2>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        {/* Scenario */}
        <div className="bg-slate-800/50 p-8 rounded-2xl border border-slate-700">
          <div className="flex items-center gap-3 text-amber-500 mb-6">
            <ShieldAlert size={28} />
            <h3 className="text-xl font-bold">情景题</h3>
          </div>
          <p className="text-2xl text-white font-serif leading-relaxed mb-8">
            “孩子被推了很委屈，<br/>
            你怎么做？”
          </p>
          <div className="text-sm text-slate-500 p-4 bg-slate-900 rounded-lg">
            不站队，只引导。妈妈们也很关注这个话题。
          </div>
        </div>

        {/* Answer/Principle */}
        <div 
          onClick={() => setRevealed(true)}
          className={`relative p-8 rounded-2xl border flex flex-col justify-center items-center text-center cursor-pointer transition-all duration-500 overflow-hidden ${revealed ? 'bg-amber-900/20 border-amber-500/50' : 'bg-slate-900 border-slate-700 hover:border-slate-500'}`}
        >
          {!revealed && (
            <div className="absolute inset-0 flex items-center justify-center bg-slate-900 z-10">
              <span className="text-slate-400 animate-pulse">点击揭晓核心原则</span>
            </div>
          )}
          
          <div className={`transform transition-all duration-500 ${revealed ? 'opacity-100 scale-100' : 'opacity-0 scale-95'}`}>
             <div className="p-4 bg-amber-500 rounded-full text-slate-900 inline-block mb-6">
                <Hand size={32} />
             </div>
             <h3 className="text-3xl font-bold text-white mb-4">
               "界限不是控制"
             </h3>
             <p className="text-xl text-amber-400">
               是让孩子安全地长大。
             </p>
          </div>
        </div>
      </div>
    </div>
  );
};