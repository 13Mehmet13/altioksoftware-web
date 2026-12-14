'use client';

import React, { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { Asterisk } from 'lucide-react';
import { cn } from '@/lib/utils';
import './parallax-scrolling.css';

// Karartma Unsplash tarafında (bri) yapılır; tarayıcı kaydırırken filtre hesaplamaz
const unsplash = (id: string, bri: number) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=1600&q=65&bri=${bri}`;

const defaultImages = {
  back: unsplash('1519681393784-d120267933ba', -12),
  middle: unsplash('1464822759023-fed622ff2c3b', -22),
  front: unsplash('1506905925346-21bda4d32df4', -32),
};

export interface ParallaxComponentProps {
  title?: React.ReactNode;
  images?: { back: string; middle: string; front: string };
  /** Başlığın altında, ilk ekranda görünen metin ve düğmeler. */
  intro?: React.ReactNode;
  /** Parallax görselinin altında gösterilen içerik. Verilmezse bir ikon gösterilir. */
  children?: React.ReactNode;
  className?: string;
}

export function ParallaxComponent({ title = 'Parallax', images = defaultImages, intro, children, className }: ParallaxComponentProps) {
  const parallaxRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return;

    gsap.registerPlugin(ScrollTrigger);

    // gsap.context yalnızca bu bileşenin oluşturduğu animasyonları temizler
    const ctx = gsap.context(() => {
      const triggerElement = parallaxRef.current?.querySelector('[data-parallax-layers]');
      if (!triggerElement) return;

      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: triggerElement,
          start: '0% 0%',
          end: '100% 0%',
          scrub: 0,
        },
      });

      const layers = [
        { layer: '1', yPercent: 70 },
        { layer: '2', yPercent: 55 },
        { layer: '3', yPercent: 40 },
        { layer: '4', yPercent: 10 },
      ];

      layers.forEach((layerObj, idx) => {
        tl.to(
          triggerElement.querySelectorAll(`[data-parallax-layer="${layerObj.layer}"]`),
          { yPercent: layerObj.yPercent, ease: 'none' },
          idx === 0 ? undefined : '<',
        );
      });
    }, parallaxRef);

    // Kaydırma tarayıcının kendisine bırakılır (en akıcısı); GSAP yalnızca katmanları taşır
    return () => ctx.revert();
  }, []);

  return (
    <div className={cn('parallax', className)} ref={parallaxRef}>
      <section className="parallax__header">
        <div className="parallax__visuals">
          <div className="parallax__black-line-overflow"></div>
          <div data-parallax-layers className="parallax__layers">
            <img src={images.back} loading="eager" data-parallax-layer="1" alt="" className="parallax__layer-img parallax__layer-img--back" />
            <img src={images.middle} loading="eager" data-parallax-layer="2" alt="" className="parallax__layer-img parallax__layer-img--middle" />
            <div data-parallax-layer="3" className="parallax__layer-title">
              <div className="parallax__title">{title}</div>
              {intro}
            </div>
            <img src={images.front} loading="eager" data-parallax-layer="4" alt="" className="parallax__layer-img parallax__layer-img--front" />
          </div>
          <div className="parallax__fade"></div>
        </div>
      </section>
      {(children || !intro) && (
        <section className="parallax__content">
          {children ?? <Asterisk className="osmo-icon-svg" aria-hidden="true" />}
        </section>
      )}
    </div>
  );
}
