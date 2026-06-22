import { lazy, Suspense } from 'react';
import { CtaBand } from '../components/CtaBand';
import { Hero } from '../sections/Hero';

const Portfolio = lazy(() => import('../sections/Portfolio').then((module) => ({ default: module.Portfolio })));
const Services = lazy(() => import('../sections/Services').then((module) => ({ default: module.Services })));
const Trust = lazy(() => import('../sections/Trust').then((module) => ({ default: module.Trust })));
const Testimonials = lazy(() => import('../sections/Testimonials').then((module) => ({ default: module.Testimonials })));

export function HomePage() {
  return (
    <>
      <Hero />
      <Suspense fallback={<div className="section-shell py-24 text-center text-ink">Loading...</div>}>
        <Portfolio />
        <Services />
        <Trust />
        <Testimonials />
        <CtaBand />
      </Suspense>
    </>
  );
}
