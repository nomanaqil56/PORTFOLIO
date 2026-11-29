import { useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { ChevronDown } from 'lucide-react';
import { KineticText } from '@/components/animations/KineticText';
import { GlassPanel } from '@/components/ui/GlassPanel';
import { SectionEyebrow } from '@/components/ui/SectionEyebrow';
import { JOURNEY_MILESTONES } from '@/data/portfolio';

interface JourneySectionProps {
  reducedMotion: boolean;
  onAudioCue: (pitch?: number) => void;
}

export function JourneySection({ reducedMotion, onAudioCue }: JourneySectionProps) {
  const [activeIdx, setActiveIdx] = useState(0);
  const [mobileOpenIdx, setMobileOpenIdx] = useState<number | null>(0);
  const activeMilestone = JOURNEY_MILESTONES[activeIdx] ?? JOURNEY_MILESTONES[0];

  const mobileProgressIdx = mobileOpenIdx !== null ? mobileOpenIdx : activeIdx;
  const spinePercent = ((mobileProgressIdx + 1) / JOURNEY_MILESTONES.length) * 100;

  return (
    <section
      id="journey"
      data-section-id="journey"
      aria-label="Development Journey"
      className="relative z-20 flex min-h-[100svh] items-center px-4 py-20 sm:px-8 md:px-12 md:py-24 lg:px-16"
    >
      <div className="mx-auto w-full max-w-6xl">
        <div className="w-full space-y-6 md:w-[62%] lg:w-[58%]">
          <div className="space-y-3">
            <SectionEyebrow text="06 / Development Journey" />
            <h2 className="kinetic-headline font-display text-[clamp(1.75rem,7.2vw,3.75rem)] font-bold uppercase leading-[0.98] tracking-[-0.015em] text-white md:text-[clamp(2.25rem,4.6vw,3.75rem)]">
              <KineticText
                text="EVOLUTION THROUGH BUILDING"
                mode="words"
                reducedMotion={reducedMotion}
              />
            </h2>
          </div>

          {/* ===== MOBILE CONNECTED VERTICAL EXPANDABLE TIMELINE (< md) ===== */}
          <div className="relative space-y-3 pl-6 md:hidden">
            {/* Spine track + active accent progress segment */}
            <div
              aria-hidden="true"
              className="absolute bottom-5 left-[9px] top-5 w-px bg-white/10"
            >
              <div
                className="w-full bg-gradient-to-b from-[#d6b384] via-[#d6b384]/60 to-transparent transition-[height] duration-300"
                style={{ height: `${spinePercent}%` }}
              />
            </div>

            {JOURNEY_MILESTONES.map((milestone, idx) => {
              const isOpen = mobileOpenIdx === idx;
              return (
                <div key={milestone.id} className="relative">
                  <span
                    aria-hidden="true"
                    className={`absolute -left-6 top-4 flex h-5 w-5 items-center justify-center rounded-full border transition-all ${
                      isOpen
                        ? 'border-[#d6b384] bg-[#d6b384]/20 shadow-[0_0_12px_rgba(214,179,132,0.5)]'
                        : 'border-white/20 bg-[#070709]'
                    }`}
                  >
                    <span
                      className={`h-1.5 w-1.5 rounded-full ${
                        isOpen ? 'bg-[#d6b384]' : 'bg-white/30'
                      }`}
                    />
                  </span>

                  <div
                    className={`overflow-hidden rounded-2xl border transition-colors ${
                      isOpen
                        ? 'border-white/20 bg-[#0b0b0f]/90 backdrop-blur-md'
                        : 'border-white/[0.08] bg-white/[0.025] backdrop-blur-sm'
                    }`}
                  >
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      onClick={() => {
                        onAudioCue(600 + idx * 35);
                        setActiveIdx(idx);
                        setMobileOpenIdx((prev) => (prev === idx ? null : idx));
                      }}
                      className="flex min-h-12 w-full items-center justify-between gap-3 px-4 py-3 text-left active:bg-white/[0.04]"
                    >
                      <div className="min-w-0 flex-1 space-y-0.5">
                        <div className="flex items-center gap-2 font-mono text-[10px] uppercase tracking-[0.16em] text-[#d6b384]">
                          <span>{milestone.code}</span>
                          <span className="text-neutral-600">/</span>
                          <span>{milestone.period}</span>
                        </div>
                        <div className="text-sm font-medium leading-snug text-white">
                          {milestone.title}
                        </div>
                      </div>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-[#d6b384]' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>

                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          initial={reducedMotion ? false : { height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={reducedMotion ? undefined : { height: 0, opacity: 0 }}
                          transition={{ duration: 0.22 }}
                          className="overflow-hidden border-t border-white/[0.08]"
                        >
                          <div className="space-y-3 p-4">
                            <p className="font-mono text-[10px] uppercase tracking-[0.14em] text-neutral-400">
                              {milestone.domain}
                            </p>
                            <p className="text-[13px] leading-relaxed text-neutral-200">
                              {milestone.summary}
                            </p>
                            <ul className="space-y-1.5 text-xs leading-relaxed text-neutral-300">
                              {milestone.highlights.map((item) => (
                                <li key={item} className="flex gap-2">
                                  <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#d6b384]" />
                                  <span>{item}</span>
                                </li>
                              ))}
                            </ul>
                            <div className="flex flex-wrap gap-1.5 pt-1">
                              {milestone.tags.map((tag) => (
                                <span
                                  key={tag}
                                  className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[9.5px] uppercase tracking-wider text-neutral-400"
                                >
                                  {tag}
                                </span>
                              ))}
                            </div>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                </div>
              );
            })}
          </div>

          {/* ===== DESKTOP SPLIT CHRONOLOGICAL SPINE & SPOTLIGHT (>= md) ===== */}
          <div className="hidden gap-5 md:grid md:grid-cols-12">
            <div
              role="tablist"
              aria-label="Journey milestones"
              className="relative space-y-2 md:col-span-5"
            >
              <div
                aria-hidden="true"
                className="absolute bottom-4 left-3.5 top-4 w-px bg-white/10"
              />
              {JOURNEY_MILESTONES.map((milestone, idx) => {
                const selected = idx === activeIdx;
                return (
                  <button
                    key={milestone.id}
                    type="button"
                    role="tab"
                    aria-selected={selected}
                    data-cursor="explore"
                    onClick={() => {
                      onAudioCue(600 + idx * 35);
                      setActiveIdx(idx);
                    }}
                    className={`relative flex w-full cursor-pointer items-start gap-3.5 rounded-xl py-2.5 pl-1.5 pr-3 text-left transition-colors ${
                      selected ? 'bg-white/[0.06] text-white' : 'text-neutral-400 hover:text-neutral-200'
                    }`}
                  >
                    <span
                      aria-hidden="true"
                      className={`relative z-10 mt-1 flex h-4 w-4 shrink-0 items-center justify-center rounded-full border transition-all ${
                        selected
                          ? 'border-[#d6b384] bg-[#d6b384]/25 shadow-[0_0_12px_rgba(214,179,132,0.5)]'
                          : 'border-white/20 bg-[#070709]'
                      }`}
                    >
                      <span
                        className={`h-1.5 w-1.5 rounded-full ${
                          selected ? 'bg-[#d6b384]' : 'bg-white/30'
                        }`}
                      />
                    </span>

                    <div>
                      <div className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d6b384]">
                        {milestone.period}
                      </div>
                      <div className="mt-0.5 text-[13px] font-medium leading-snug">
                        {milestone.title}
                      </div>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="md:col-span-7">
              <AnimatePresence mode="wait">
                <motion.div
                  key={activeMilestone.id}
                  initial={reducedMotion ? false : { opacity: 0, x: 10 }}
                  animate={{ opacity: 1, x: 0 }}
                  exit={reducedMotion ? undefined : { opacity: 0, x: -8 }}
                  transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
                >
                  <GlassPanel className="space-y-4 p-6">
                    <div className="space-y-1 border-b border-white/[0.08] pb-3.5">
                      <div className="flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.18em]">
                        <span className="text-[#d6b384]">{activeMilestone.period}</span>
                        <span className="text-neutral-500">Milestone {activeMilestone.code}</span>
                      </div>
                      <h3 className="font-display text-2xl uppercase tracking-[0.02em] text-white">
                        {activeMilestone.title}
                      </h3>
                      <p className="font-mono text-[10.5px] uppercase tracking-[0.14em] text-neutral-400">
                        {activeMilestone.domain}
                      </p>
                    </div>

                    <p className="text-[13.5px] leading-relaxed text-neutral-200">
                      {activeMilestone.summary}
                    </p>

                    <ul className="space-y-2 text-[12.5px] leading-relaxed text-neutral-300">
                      {activeMilestone.highlights.map((item) => (
                        <li key={item} className="flex gap-2">
                          <span className="mt-1.5 h-1 w-1 shrink-0 rounded-full bg-[#d6b384]" />
                          <span>{item}</span>
                        </li>
                      ))}
                    </ul>

                    <div className="flex flex-wrap gap-1.5 pt-2">
                      {activeMilestone.tags.map((tag) => (
                        <span
                          key={tag}
                          className="rounded-full border border-white/10 bg-white/[0.03] px-2.5 py-0.5 font-mono text-[10px] uppercase tracking-wider text-neutral-400"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  </GlassPanel>
                </motion.div>
              </AnimatePresence>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
