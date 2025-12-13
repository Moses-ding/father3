import React, { useState, useEffect, useCallback } from 'react';
import { Layout } from './components/Layout';
import { IntroSlide } from './components/slides/IntroSlide';
import { RulesSlide } from './components/slides/RulesSlide';
import { IcebreakerSlide } from './components/slides/IcebreakerSlide';
import { ToneSlide } from './components/slides/ToneSlide';
import { MouthSlide } from './components/slides/MouthSlide';
import { HandSlide } from './components/slides/HandSlide';
import { HeartSlide } from './components/slides/HeartSlide';
import { ClosingSlide } from './components/slides/ClosingSlide';
import { NextStepsSlide } from './components/slides/NextStepsSlide';
import { SlideContent } from './types';

const SLIDES: SlideContent[] = [
  { id: 'intro', component: IntroSlide, time: '10:00' },
  { id: 'rules', component: RulesSlide, time: '10:00 - 10:03' },
  { id: 'icebreaker', component: IcebreakerSlide, time: '10:03 - 10:10' },
  { id: 'tone', component: ToneSlide, time: '10:10 - 10:20' },
  { id: 'mouth', component: MouthSlide, time: '10:20 - 10:35' },
  { id: 'hand', component: HandSlide, time: '10:35 - 10:50' },
  { id: 'heart', component: HeartSlide, time: '10:50 - 10:58' },
  { id: 'closing', component: ClosingSlide, time: '10:58 - 11:00' },
  { id: 'next', component: NextStepsSlide, time: 'End' },
];

export default function App() {
  const [currentSlideIndex, setCurrentSlideIndex] = useState(0);

  const nextSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.min(prev + 1, SLIDES.length - 1));
  }, []);

  const prevSlide = useCallback(() => {
    setCurrentSlideIndex((prev) => Math.max(prev - 1, 0));
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' || e.key === ' ') {
        nextSlide();
      } else if (e.key === 'ArrowLeft') {
        prevSlide();
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [nextSlide, prevSlide]);

  const CurrentSlideComponent = SLIDES[currentSlideIndex].component;

  return (
    <Layout
      currentSlide={currentSlideIndex}
      totalSlides={SLIDES.length}
      time={SLIDES[currentSlideIndex].time}
      onNext={nextSlide}
      onPrev={prevSlide}
    >
      <CurrentSlideComponent
        isActive={true}
        onNext={nextSlide}
        onPrev={prevSlide}
      />
    </Layout>
  );
}