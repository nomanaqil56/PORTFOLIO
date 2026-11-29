import { useEffect, useRef } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

interface MarqueeBackdropProps {
  reducedMotion: boolean;
}

const WORD_REPEATS = Array.from({ length: 8 });

function MarqueeTrack({
  word,
  direction,
  sizeClass,
}: {
  word: string;
  direction: 'left' | 'right';
  sizeClass: string;
}) {
  const animClass = direction === 'left' ? 'marquee-track-left' : 'marquee-track-right';

  return (
    <div className={`flex w-max ${animClass}`}>
      {[0, 1].map((half) => (
        <div key={half} className="flex shrink-0 items-center">
          {WORD_REPEATS.map((_, idx) => (
            <span
              key={idx}
              className={`select-none pr-[0.16em] font-display font-bold leading-[0.86] tracking-[-0.065em] text-[#d0d0d0] ${sizeClass}`}
            >
              {word}
            </span>
          ))}
        </div>
      ))}
    </div>
  );
}

/**
 * Adaptive background WEB / DEV typography:
 * - Desktop: sweeping oversized diagonal ribbons matching Slide1.html composition
 * - Portrait mobile: calibrated vertical cadence framing the middle hero 3D stage
 */
export function MarqueeBackdrop({ reducedMotion }: MarqueeBackdropProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const topRibbonRef = useRef<HTMLDivElement>(null);
  const bottomRibbonRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (reducedMotion || !containerRef.current || !topRibbonRef.current || !bottomRibbonRef.current) {
      return;
    }

    gsap.registerPlugin(ScrollTrigger);

    const ctx = gsap.context(() => {
      gsap.to(containerRef.current, {
        opacity: 0.06,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: '28% top',
          scrub: true,
        },
      });

      gsap.to(topRibbonRef.current, {
        yPercent: -12,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });

      gsap.to(bottomRibbonRef.current, {
        yPercent: 12,
        ease: 'none',
        scrollTrigger: {
          trigger: document.documentElement,
          start: 'top top',
          end: 'bottom bottom',
          scrub: true,
        },
      });
    }, containerRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="marquee-edge-mask pointer-events-none fixed inset-0 z-[1] overflow-hidden opacity-[0.18] md:opacity-[0.21]"
    >
      {/* Top WEB ribbon — higher & tighter on portrait mobile, sweeping on desktop */}
      <div
        ref={topRibbonRef}
        className="absolute -left-[12vw] -right-[12vw] top-[14%] -rotate-[2deg] md:-left-[8vw] md:-right-[8vw] md:-top-[6%] md:-rotate-[3deg]"
      >
        <MarqueeTrack
          word="WEB"
          direction="left"
          sizeClass="text-[4.6rem] sm:text-[6.2rem] md:text-[clamp(6.5rem,17.5vw,16rem)]"
        />
      </div>

      {/* Bottom DEV ribbon — framing lower portrait aperture cleanly */}
      <div
        ref={bottomRibbonRef}
        className="absolute -left-[12vw] -right-[12vw] top-[44%] rotate-[2deg] md:-left-[8vw] md:-right-[8vw] md:top-[61%] md:rotate-[3deg]"
      >
        <MarqueeTrack
          word="DEV"
          direction="right"
          sizeClass="text-[4.6rem] sm:text-[6.2rem] md:text-[clamp(6.5rem,17.5vw,16rem)]"
        />
      </div>
    </div>
  );
}
