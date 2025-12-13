import { ReactNode } from 'react';

export interface SlideProps {
  isActive: boolean;
  onNext: () => void;
  onPrev: () => void;
}

export interface SlideContent {
  id: string;
  component: React.FC<SlideProps>;
  title?: string;
  time?: string;
}

export enum ThemeColor {
  Dark = "bg-slate-900 text-white",
  Light = "bg-stone-100 text-slate-900",
  Accent = "bg-amber-600 text-white"
}