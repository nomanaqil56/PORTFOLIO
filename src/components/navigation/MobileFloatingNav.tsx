import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import {
  ArrowUp,
  ArrowUpRight,
  ChevronLeft,
  ChevronRight,
  ChevronUp,
  X,
} from 'lucide-react';
import { SECTIONS, SECTION_ORDER } from '@/data/navigation';
import { OWNER_PROFILE } from '@/data/portfolio';
import { useScrollController } from '@/hooks/useScrollState';
import type { SectionId } from '@/types/portfolio';

interface MobileFloatingNavProps {
  reducedMotion: boolean;
  hidden?: boolean;
  onAudioCue: (pitch?: number) => void;
}

export function MobileFloatingNav({
  reducedMotion,
  hidden = false,
  onAudioCue,
}: MobileFloatingNavProps) {
  const { activeSection, scrollToSection } = useScrollController();
  const [sheetOpen, setSheetOpen] = useState(false);

  const currentIdx = Math.max(0, SECTION_ORDER.indexOf(activeSection));
  const currentMeta = SECTIONS[currentIdx] ?? SECTIONS[0];
  const prevSection = currentIdx > 0 ? SECTION_ORDER[currentIdx - 1] : null;
  const nextSection =
    currentIdx < SECTION_ORDER.length - 1 ? SECTION_ORDER[currentIdx + 1] : null;

  useEffect(() => {
    if (hidden && sheetOpen) {
      setSheetOpen(false);
    }
  }, [hidden, sheetOpen]);

  const navigateTo = (sectionId: SectionId, pitch = 620) => {
    setSheetOpen(false);
    onAudioCue(pitch);
    scrollToSection(sectionId);
  };

  if (hidden) {
    return null;
  }

  const progressPercent = ((currentIdx + 1) / SECTIONS.length) * 100;

  return (
    <div className="pointer-events-none fixed inset-x-0 z-40 px-3 safe-bottom-dock md:hidden">
      <div className="mx-auto flex max-w-md flex-col items-stretch gap-2">
        <AnimatePresence>
          {sheetOpen && (
            <motion.div
              id="mobile-floating-section-sheet"
              role="dialog"
              aria-label="Section switcher"
              initial={reducedMotion ? false : { opacity: 0, y: 14, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={reducedMotion ? undefined : { opacity: 0, y: 10, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="mobile-dock-surface pointer-events-auto rounded-2xl p-2.5"
            >
              <div className="mb-2 flex items-center justify-between px-2 pt-0.5">
                <span className="font-mono text-[10px] uppercase tracking-[0.22em] text-neutral-400">
                  Navigate Chapters
                </span>
                <button
                  type="button"
                  onClick={() => setSheetOpen(false)}
                  aria-label="Close section switcher"
                  className="inline-flex h-9 w-9 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-neutral-300 active:scale-95"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              </div>

              <div className="grid grid-cols-1 gap-1">
                {SECTIONS.map((section) => {
                  const isActive = section.id === activeSection;
                  return (
                    <button
                      key={section.id}
                      type="button"
                      onClick={() => navigateTo(section.id, isActive ? 540 : 680)}
                      aria-current={isActive ? 'location' : undefined}
                      className={`flex min-h-11 items-center justify-between rounded-xl px-3 py-2 text-left transition-colors active:scale-[0.99] ${
                        isActive
                          ? 'border border-[#d6b384]/45 bg-[#d6b384]/12 text-white'
                          : 'border border-transparent bg-white/[0.025] text-neutral-300'
                      }`}
                    >
                      <span className="flex items-center gap-2.5">
                        <span
                          className={`font-mono text-[10px] ${
                            isActive ? 'text-[#d6b384]' : 'text-neutral-500'
                          }`}
                        >
                          {section.index}
                        </span>
                        <span className="text-xs font-medium uppercase tracking-[0.16em]">
                          {section.label}
                        </span>
                      </span>
                      {isActive && (
                        <span className="h-1.5 w-1.5 rounded-full bg-[#d6b384]" />
                      )}
                    </button>
                  );
                })}
              </div>

              <div className="mt-2 flex items-center justify-between gap-2 border-t border-white/10 pt-2">
                <a
                  href={OWNER_PROFILE.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  onClick={() => setSheetOpen(false)}
                  className="inline-flex min-h-11 flex-1 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.03] px-3 text-[11px] font-mono uppercase tracking-[0.16em] text-neutral-200"
                >
                  GitHub Profile
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#d6b384]" aria-hidden="true" />
                </a>
                {activeSection !== 'intro' && (
                  <button
                    type="button"
                    onClick={() => navigateTo('intro', 760)}
                    className="inline-flex min-h-11 items-center justify-center gap-1.5 rounded-xl border border-white/15 bg-white text-black px-3.5 text-[11px] font-semibold uppercase tracking-[0.14em]"
                  >
                    <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
                    Top
                  </button>
                )}
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Compact thumb-friendly floating dock */}
        <nav
          aria-label="Mobile quick section navigation"
          className="mobile-dock-surface pointer-events-auto relative overflow-hidden rounded-2xl px-1.5 py-1.5"
        >
          {/* Thin chapter progress hairline */}
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-x-3 bottom-0 h-[2px] overflow-hidden rounded-full bg-white/[0.06]"
          >
            <div
              className="h-full bg-gradient-to-r from-[#d6b384] via-white to-[#79c8e8] transition-[width] duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>

          <div className="flex items-center justify-between gap-1">
            <button
              type="button"
              disabled={!prevSection}
              onClick={() => prevSection && navigateTo(prevSection, 540)}
              aria-label={prevSection ? `Previous section (${prevSection})` : 'At first section'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-neutral-200 transition-colors active:scale-95 disabled:opacity-30"
            >
              <ChevronLeft className="h-4 w-4" aria-hidden="true" />
            </button>

            <button
              type="button"
              onClick={() => {
                onAudioCue(660);
                setSheetOpen((prev) => !prev);
              }}
              aria-expanded={sheetOpen}
              aria-controls="mobile-floating-section-sheet"
              aria-label={`Current section ${currentMeta.label}. Tap to choose section.`}
              className="flex min-h-11 flex-1 items-center justify-between gap-2 rounded-xl px-2.5 text-left transition-colors active:bg-white/[0.06]"
            >
              <div className="min-w-0">
                <div className="flex items-center gap-1.5">
                  <span className="font-mono text-[10px] text-[#d6b384]">
                    {currentMeta.index}/{String(SECTIONS.length).padStart(2, '0')}
                  </span>
                  <span className="truncate font-mono text-[11px] font-medium uppercase tracking-[0.14em] text-white">
                    {currentMeta.navLabel}
                  </span>
                </div>
                <p className="truncate text-[10px] text-neutral-400">
                  {sheetOpen ? 'Tap chapter above' : 'Tap for chapters'}
                </p>
              </div>
              <ChevronUp
                className={`h-4 w-4 shrink-0 text-neutral-400 transition-transform duration-200 ${
                  sheetOpen ? 'rotate-180 text-white' : ''
                }`}
                aria-hidden="true"
              />
            </button>

            <button
              type="button"
              disabled={!nextSection}
              onClick={() => nextSection && navigateTo(nextSection, 660)}
              aria-label={nextSection ? `Next section (${nextSection})` : 'At final section'}
              className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-white/8 bg-white/[0.03] text-neutral-200 transition-colors active:scale-95 disabled:opacity-30"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>

            {activeSection !== 'intro' && (
              <button
                type="button"
                onClick={() => navigateTo('intro', 760)}
                aria-label="Return to top section"
                className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#d6b384]/35 bg-[#d6b384]/15 text-[#f4d7ac] transition-colors active:scale-95"
              >
                <ArrowUp className="h-4 w-4" aria-hidden="true" />
              </button>
            )}
          </div>
        </nav>
      </div>
    </div>
  );
}
