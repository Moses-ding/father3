import React, { useState } from 'react';
import { SlideProps } from '../../types';
import { Quote } from 'lucide-react';

export const MouthSlide: React.FC<SlideProps> = () => {
  const [words, setWords] = useState(['', '', '']);

  const handleChange = (index: number, value: string) => {
    const newWords = [...words];
    newWords[index] = value;
    setWords(newWords);
  };

  return (
    <div className="w-full max-w-4xl grid md:grid-cols-2 gap-12 items-center">
      <div>
        <div className="text-blue-400 font-mono text-sm tracking-wider mb-4">PART 01</div>
        <h2 className="text-5xl font-serif font-bold mb-6 text-white">
          父亲的嘴<br/>
          <span className="text-blue-400 text-3xl">给孩子“命名”</span>
        </h2>
        <p className="text-slate-400 text-lg leading-relaxed mb-8">
          一分钟讲清楚：你说的话，会变成孩子对自己的看法。<br/>
          <span className="text-xs opacity-50 block mt-2">（不是鸡汤，是发展心理学）</span>
        </p>

        <div className="p-6 bg-slate-800 rounded-xl border-l-4 border-blue-500">
           <Quote size={24} className="text-blue-500 mb-2 opacity-50" />
           <p className="text-white italic text-lg">
             {words.filter(w => w).length === 3 
               ? `“我的孩子是 ${words[0]}、${words[1]} 且 ${words[2]} 的人。”` 
               : "请在右侧写下你希望孩子一生带着的3个词..."}
           </p>
        </div>
      </div>

      <div className="bg-slate-900 border border-slate-700 p-8 rounded-2xl shadow-2xl">
        <h3 className="text-lg font-semibold text-slate-200 mb-6 flex items-center gap-2">
           <span className="w-2 h-2 rounded-full bg-blue-500"></span>
           小练习：写下3个词
        </h3>
        <div className="space-y-4">
          {words.map((word, i) => (
            <div key={i} className="relative">
              <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 font-mono text-sm">
                0{i + 1}
              </span>
              <input
                type="text"
                value={word}
                onChange={(e) => handleChange(i, e.target.value)}
                placeholder={['例如：勇敢', '例如：诚实', '例如：快乐'][i]}
                className="w-full bg-slate-800 border border-slate-600 rounded-lg py-4 pl-12 pr-4 text-white focus:outline-none focus:border-blue-500 transition-colors placeholder:text-slate-600"
              />
            </div>
          ))}
        </div>
        <div className="mt-8 pt-6 border-t border-slate-700 text-center">
           <p className="text-sm text-slate-400">
             现场把它改写成一句完整的话<br/>
             <span className="text-blue-400">（行动卡第一格）</span>
           </p>
        </div>
      </div>
    </div>
  );
};