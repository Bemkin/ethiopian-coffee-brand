'use client';
import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

if (typeof window !== 'undefined') {
  gsap.registerPlugin(ScrollTrigger);
}

export default function VideoPortal() {
  const containerRef = useRef<HTMLElement>(null);
  const videoWrapperRef = useRef<HTMLDivElement>(null);
  const textRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!containerRef.current || !videoWrapperRef.current || !textRef.current) return;

    const mm = gsap.matchMedia();

    mm.add("(min-width: 768px)", () => {
      // Desktop Setup (Wide Horizontal Portal)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%", 
          scrub: 1.2, // Smooth interpolation for desktop
          pin: true,
          preventOverlaps: true,
          fastScrollEnd: true,
          anticipatePin: 1,
        }
      });

      tl.fromTo(videoWrapperRef.current, 
        { clipPath: "inset(20% 30% 20% 30% round 24px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power2.inOut" }, 0
      )
      .to('.watermark-text', { opacity: 0, scale: 1.1, duration: 0.8, ease: 'power2.out' }, 0) 
      .fromTo(textRef.current, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, "-=0.2" 
      );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      }
    });

    mm.add("(max-width: 767px)", () => {
      // Mobile Setup (Tall Portrait Portal)
      const tl = gsap.timeline({
        scrollTrigger: {
          trigger: containerRef.current,
          start: "top top",
          end: "+=150%", 
          scrub: 1.5, // 1.5s heavy dampening to fully obliterate iOS Chrome scroll jitter
          pin: true,
          preventOverlaps: true,
          fastScrollEnd: true,
          anticipatePin: 1,
        }
      });

      tl.fromTo(videoWrapperRef.current, 
        { clipPath: "inset(15% 10% 15% 10% round 24px)" },
        { clipPath: "inset(0% 0% 0% 0% round 0px)", duration: 1, ease: "power2.inOut" }, 0
      )
      .to('.watermark-text', { opacity: 0, scale: 1.1, duration: 0.8, ease: 'power2.out' }, 0) 
      .fromTo(textRef.current, 
        { opacity: 0, y: 50 },
        { opacity: 1, y: 0, duration: 0.4, ease: "power2.out" }, "-=0.2" 
      );

      return () => {
        tl.scrollTrigger?.kill();
        tl.kill();
      }
    });

    return () => mm.revert();
  }, []);

  // Task 79: iOS Video Autoplay Hardening
  useEffect(() => {
    const videos = containerRef.current?.querySelectorAll('video');
    if (!videos) return;

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        const vid = entry.target as HTMLVideoElement;
        if (entry.isIntersecting) {
          vid.play().catch(() => {});
        } else {
          vid.pause();
        }
      });
    }, { threshold: 0.05, rootMargin: "100px" });

    videos.forEach(vid => observer.observe(vid));

    // Task 121: Loading Readiness Dispatcher
    let loadedCount = 0;
    const handleCanPlayThrough = () => {
      loadedCount++;
      if (loadedCount >= videos.length) {
        window.dispatchEvent(new CustomEvent('app-component-ready', { detail: { id: 'portal' } }));
        console.log('Portal ready');
      }
    };

    videos.forEach(v => {
      if ((v as HTMLVideoElement).readyState >= 1) handleCanPlayThrough(); // HAVE_METADATA is sufficient
      else v.addEventListener('loadedmetadata', handleCanPlayThrough, { once: true });
    });

    return () => {
      videos.forEach(vid => observer.unobserve(vid));
      observer.disconnect();
    };
  }, []);

  return (
    <section ref={containerRef} className="relative z-50 h-svh md:h-screen w-full bg-brand-cream flex items-center justify-center overflow-hidden mt-0 md:mt-[15vh]">
      
      {/* 1. The Floating Chapter Label */}
      <div className="absolute top-[15vh] w-full text-center z-10 pointer-events-none">
        <p className="font-sans text-xs md:text-sm tracking-[0.4em] uppercase text-brand-navy/60">
          Chapter 02
        </p>
      </div>

      {/* 2. Massive Background Watermark */}
      <div className="absolute inset-0 z-0 flex items-center justify-center pointer-events-none overflow-hidden">
        <h2 className="watermark-text font-serif text-[18vw] text-brand-navy opacity-10 tracking-tighter leading-none whitespace-nowrap select-none">
          The Alchemy
        </h2>
      </div>

      {/* 3. The Portal GPU Masked Card */}
      <div 
        ref={videoWrapperRef}
        className="absolute inset-0 z-20 w-full h-full flex flex-col items-center justify-center bg-[#0a0a0a] overflow-hidden portal-mask"
        style={{ 
          // Removed hard-coded desktop insets to prevent hydration snap on mobile
          clipPath: "inset(0% 0% round 0px)", 
          WebkitClipPath: "inset(0% 0% round 0px)",
          transform: "translateZ(0)",
          willChange: "clip-path, -webkit-clip-path" 
        }}
        data-cursor="PLAY"
      >
        {/* Desktop Video */}
        <video 
          src="/assets/ceremony2.mp4"
          poster="/assets/ceremony2-poster.jpg"
          muted loop playsInline
          {...{"webkit-playsinline": "true"}}
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 hidden md:block"
        />

        {/* Mobile Video (Native Vertical) */}
        <video 
          src="/assets/VID_20260320_205834_999.mp4"
          poster="/assets/VID_20260320_205834_999-poster.jpg"
          muted loop playsInline
          {...{"webkit-playsinline": "true"}}
          preload="metadata"
          className="absolute inset-0 w-full h-full object-cover opacity-60 scale-105 md:hidden"
        />
        
        {/* Text overlay */}
        <div 
          ref={textRef}
          className="relative z-30 text-center text-brand-cream px-4"
        >
          <h3 className="font-serif text-5xl md:text-7xl lg:text-8xl mb-6 tracking-tight">
            Roasted to<br/>Perfection.</h3>
          <p className="font-sans text-xs md:text-sm tracking-[0.4em] uppercase text-brand-cream/80">
            Unlocking the wild matrix
          </p>
        </div>
      </div>
    </section>
  );
}
