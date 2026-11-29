import { useEffect, useRef } from 'react';
import type { PointerEvent } from 'react';
import gsap from 'gsap';
import { ArrowDownRight, RotateCw } from 'lucide-react';
import { KineticText } from '@/components/animations/KineticText';
import { Magnetic } from '@/components/interactions/MagneticButton';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { ProfilePortrait } from '@/components/ui/ProfilePortrait';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { OWNER_PROFILE } from '@/data/portfolio';
import { useScrollController } from '@/hooks/useScrollState';

interface IntroSectionProps {
  reducedMotion: boolean;
  isTouchPrimary: boolean;
  onDragRotate: (dyaw: number, dpitch: number) => void;
  onAudioCue: (pitch?: number) => void;
}

export function IntroSection({
  reducedMotion,
  isTouchPrimary,
  onDragRotate,
  onAudioCue,
}: IntroSectionProps) {
  const { scrollToSection } = useScrollController();
  const sectionRef = useRef<HTMLElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);
  const mobileHeroRef = useRef<HTMLDivElement>(null);
  const draggingRef = useRef<{
    active: boolean;
    startX: number;
    startY: number;
    x: number;
    y: number;
    pointerType: string;
  }>({
    active: false,
    startX: 0,
    startY: 0,
    x: 0,
    y: 0,
    pointerType: 'mouse',
  });

  useEffect(() => {
    if (reducedMotion) return;

    const ctx = gsap.context(() => {
      if (panelRef.current) {
        gsap.fromTo(
          panelRef.current,
          { opacity: 0, x: -24 },
          { opacity: 1, x: 0, duration: 0.95, ease: 'power3.out', delay: 0.25 },
        );
      }
      if (mobileHeroRef.current) {
        gsap.fromTo(
          mobileHeroRef.current,
          { opacity: 0, y: 18 },
          { opacity: 1, y: 0, duration: 0.85, ease: 'power3.out', delay: 0.2 },
        );
      }
    }, sectionRef);

    return () => ctx.revert();
  }, [reducedMotion]);

  const handleDragStart = (e: PointerEvent<HTMLDivElement>) => {
    draggingRef.current = {
      active: true,
      startX: e.clientX,
      startY: e.clientY,
      x: e.clientX,
      y: e.clientY,
      pointerType: e.pointerType,
    };
    if (e.pointerType !== 'touch') {
      e.currentTarget.setPointerCapture(e.pointerId);
    }
  };

  const handleDragMove = (e: PointerEvent<HTMLDivElement>) => {
    if (!draggingRef.current.active) return;
    const dx = e.clientX - draggingRef.current.x;
    const dy = e.clientY - draggingRef.current.y;
    draggingRef.current.x = e.clientX;
    draggingRef.current.y = e.clientY;

    if (draggingRef.current.pointerType === 'touch') {
      const totalDx = Math.abs(e.clientX - draggingRef.current.startX);
      const totalDy = Math.abs(e.clientY - draggingRef.current.startY);
      // Let predominantly vertical swipes scroll naturally; horizontal swipes orbit the cube
      if (totalDx > 4 && totalDx >= totalDy * 0.85) {
        onDragRotate(dx * 0.013, dy * 0.004);
      }
      return;
    }

    onDragRotate(dx * 0.01, dy * 0.008);
  };

  const handleDragEnd = () => {
    draggingRef.current.active = false;
  };

  return (
    <section
      ref={sectionRef}
      id="intro"
      data-section-id="intro"
      aria-label="Introduction"
      className="relative z-20 min-h-[100svh] md:h-[100svh] md:min-h-[650px]"
    >
      {/* ===== PORTRAIT ANDROID / MOBILE HERO (< md) ===== */}
      <div
        ref={mobileHeroRef}
        className="flex min-h-[100svh] flex-col justify-between px-4 pb-24 pt-[4.25rem] sm:px-6 md:hidden"
      >
        {/* Top identity + circular portrait */}
        <GlassPanel className="p-3 min-[360px]:p-3.5 sm:p-5">
          <div className="flex items-center justify-between gap-3">
            <div className="min-w-0 flex-1 space-y-1">
              <SectionEyebrow text="01 / Introduction" />
              <h1 className="kinetic-headline font-display text-[clamp(1.65rem,8vw,2.65rem)] font-bold uppercase leading-[0.95] tracking-[0.03em] text-white">
                {OWNER_PROFILE.name}
              </h1>
              <p className="font-mono text-[9px] uppercase leading-snug tracking-[0.1em] text-[#d6b384] min-[360px]:text-[10px] min-[360px]:tracking-[0.12em]">
                {OWNER_PROFILE.roleHeadline}
              </p>
            </div>
            <ProfilePortrait
              reducedMotion={reducedMotion}
              className="h-14 w-14 shrink-0 min-[360px]:h-[68px] min-[360px]:w-[68px] min-[375px]:h-20 min-[375px]:w-20"
            />
          </div>
        </GlassPanel>

        {/* Dedicated unobstructed center window for the mobile 3D monolith + portrait WEB/DEV marquee */}
        <div
          aria-label="Interactive 3D monolith stage. Swipe horizontally to rotate."
          onPointerDown={handleDragStart}
          onPointerMove={handleDragMove}
          onPointerUp={handleDragEnd}
          onPointerCancel={handleDragEnd}
          className="relative my-1.5 flex min-h-[28svh] flex-1 touch-pan-y select-none flex-col items-center justify-end pb-1 min-[360px]:min-h-[30svh] sm:min-h-[34svh]"
        >
          <span className="pointer-events-none inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#050505]/75 px-3 py-1 font-mono text-[9px] uppercase tracking-[0.16em] text-neutral-300 backdrop-blur-md min-[360px]:text-[9.5px] min-[360px]:tracking-[0.18em]">
            <RotateCw className="h-3 w-3 text-[#d6b384]" aria-hidden="true" />
            <span>Swipe to orbit 3D cube</span>
          </span>
        </div>

        {/* Bottom glass philosophy plaque & thumb-sized primary CTA */}
        <GlassPanel className="space-y-2.5 p-3.5 min-[360px]:space-y-3 min-[360px]:p-4 sm:p-5">
          <div className="space-y-1 min-[360px]:space-y-1.5">
            <h2 className="font-mono text-[9.5px] uppercase tracking-[0.16em] text-neutral-400 min-[360px]:text-[10px] min-[360px]:tracking-[0.2em]">
              {OWNER_PROFILE.degree}
            </h2>
            <p className="text-[12.5px] leading-[1.52] text-neutral-200/95 min-[360px]:text-[13.5px] min-[360px]:leading-[1.58]">
              {OWNER_PROFILE.introHook}
            </p>
          </div>

          <div className="flex flex-col gap-2.5 border-t border-white/[0.08] pt-2.5 min-[360px]:gap-3 min-[360px]:pt-3">
            <p className="font-mono text-[10px] leading-relaxed text-neutral-400 min-[360px]:text-[10.5px]">
              &ldquo;{OWNER_PROFILE.philosophy}&rdquo;
            </p>
            <button
              type="button"
              onClick={() => {
                onAudioCue(660);
                scrollToSection('about');
              }}
              className="inline-flex min-h-11 w-full items-center justify-center gap-2 rounded-full border border-white/15 bg-white/[0.06] px-5 py-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-white transition-colors active:scale-[0.99] active:border-[#d6b384]/60 active:bg-white/10"
            >
              <span>Enter Experience</span>
              <ArrowDownRight className="h-4 w-4 text-[#d6b384]" aria-hidden="true" />
            </button>
          </div>
        </GlassPanel>
      </div>

      {/* ===== DESKTOP CINEMATIC HERO (>= md) ===== */}
      <div className="hidden md:block md:h-full md:w-full">
        {/* Left vertical glass plaque preserving Slide1.html's composition */}
        <div
          ref={panelRef}
          className="md:absolute md:bottom-5 md:left-4 md:top-16 md:w-[clamp(278px,27vw,356px)] lg:left-6"
        >
          <GlassPanel className="flex h-full flex-col justify-between gap-5 p-6">
            <div className="space-y-4">
              <div className="space-y-2 border-b border-white/[0.08] pb-4">
                <SectionEyebrow text="01 / Introduction" />
                <h1 className="kinetic-headline font-display text-4xl font-bold uppercase tracking-[0.03em] text-white">
                  <KineticText
                    text={OWNER_PROFILE.name}
                    mode="chars"
                    reducedMotion={reducedMotion}
                    immediate
                    delay={0.35}
                  />
                </h1>
                <p className="font-mono text-[10.5px] uppercase leading-relaxed tracking-[0.14em] text-[#d6b384]">
                  {OWNER_PROFILE.roleHeadline}
                </p>
              </div>

              <div className="space-y-2.5">
                <h2 className="font-mono text-[10.5px] uppercase tracking-[0.22em] text-neutral-400">
                  {OWNER_PROFILE.degree}
                </h2>
                <p className="text-[14px] leading-[1.6] text-neutral-200/95">
                  {OWNER_PROFILE.introHook}
                </p>
              </div>
            </div>

            <div className="space-y-3.5 border-t border-white/[0.08] pt-4">
              <p className="font-mono text-[11px] leading-relaxed text-neutral-400">
                &ldquo;{OWNER_PROFILE.philosophy}&rdquo;
              </p>
              <Magnetic disabled={reducedMotion || isTouchPrimary} cursor="explore">
                <button
                  type="button"
                  onClick={() => {
                    onAudioCue(660);
                    scrollToSection('about');
                  }}
                  className="group inline-flex cursor-pointer items-center gap-2 rounded-full border border-white/15 bg-white/[0.05] px-4 py-2 font-mono text-[10.5px] uppercase tracking-[0.16em] text-white transition-colors hover:border-[#d6b384]/60 hover:bg-white/10"
                >
                  <span>Enter Experience</span>
                  <ArrowDownRight
                    className="h-3.5 w-3.5 text-[#d6b384] transition-transform duration-300 group-hover:translate-x-0.5 group-hover:translate-y-0.5"
                    aria-hidden="true"
                  />
                </button>
              </Magnetic>
            </div>
          </GlassPanel>
        </div>

        {/* Centered non-blocking interactive 3D drag zone on desktop */}
        {!reducedMotion && (
          <div
            aria-hidden="true"
            data-cursor="drag"
            onPointerDown={handleDragStart}
            onPointerMove={handleDragMove}
            onPointerUp={handleDragEnd}
            onPointerCancel={handleDragEnd}
            className="md:absolute md:left-1/2 md:top-1/2 md:block md:h-72 md:w-72 md:-translate-x-1/2 md:-translate-y-1/2 md:cursor-grab md:rounded-full md:active:cursor-grabbing"
            title="Drag to rotate 3D centerpiece"
          />
        )}

        {/* Bottom-center scroll cue */}
        <div className="pointer-events-none md:absolute md:bottom-6 md:left-1/2 md:flex md:-translate-x-1/2 md:flex-col md:items-center md:gap-2">
          <span className="font-mono text-[10px] uppercase tracking-[0.26em] text-neutral-500">
            Drag Monolith · Scroll to Explore
          </span>
          <span className="h-5 w-px bg-gradient-to-b from-white/40 to-transparent" />
        </div>

        {/* Bottom-right circular portrait preserved from Slide1.html */}
        <div data-cursor="view" className="md:absolute md:bottom-5 md:right-12 lg:right-16">
          <ProfilePortrait
            reducedMotion={reducedMotion}
            className="md:h-[clamp(200px,22vw,300px)] md:w-[clamp(200px,22vw,300px)]"
          />
        </div>
      </div>
    </section>
  );
}
