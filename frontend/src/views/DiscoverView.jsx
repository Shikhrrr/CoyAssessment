import { useCallback, useEffect, useState } from 'react';
import { Heart, X } from 'lucide-react';
import { BrandLogo } from '../components/BrandLogo.jsx';
import { SwipeCard } from '../components/SwipeCard.jsx';

// Swipeable discovery deck with desktop action buttons and empty state
export function DiscoverView({ profiles, loading, error, onRetry, onSwipe, onOpenMatches, modalOpen }) {
  const [exitDirection, setExitDirection] = useState(null);
  const [submitting, setSubmitting] = useState(false);

  const currentProfile = profiles[0] ?? null;
  const nextProfile = profiles[1] ?? null;

  const triggerSwipe = useCallback(
    async (action) => {
      if (!currentProfile || submitting) return;
      setSubmitting(true);
      setExitDirection(action);
      await new Promise((r) => setTimeout(r, 220));
      await onSwipe(currentProfile.id, action);
      setExitDirection(null);
      setSubmitting(false);
    },
    [currentProfile, submitting, onSwipe]
  );

  // Support Left/Right arrow keys for desktop swiping when no modal is open
  useEffect(() => {
    const handleKeyDown = (e) => {
      if (modalOpen || !currentProfile || submitting) return;
      if (e.key === 'ArrowLeft') triggerSwipe('pass');
      if (e.key === 'ArrowRight') triggerSwipe('like');
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [modalOpen, currentProfile, submitting, triggerSwipe]);

  return (
    <section aria-label="Discover">
      <header className="flex items-center justify-between mb-5">
        <div>
          <BrandLogo />
          <h1 className="mt-2 mb-1 text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Discover
          </h1>
        </div>
      </header>

      {loading ? (
        <div className="bg-surface rounded-[30px] p-7">
          <p className="m-0 text-base text-muted">Finding people near you...</p>
        </div>
      ) : error ? (
        <div className="bg-lavender border-[2.5px] border-ink rounded-[30px] shadow-hard p-7">
          <h2 className="mt-0 mb-2 text-xl font-bold">Couldn&apos;t load profiles</h2>
          <p className="mt-0 mb-4 text-base text-muted">{error}</p>
          <button
            type="button"
            className="bg-pink text-ink border-[2.5px] border-ink rounded-full px-7 py-3.5 text-[17px] font-bold shadow-hard transition-all duration-150 hover:-translate-x-px hover:-translate-y-px active:translate-x-[3px] active:translate-y-[4px] active:shadow-hard-pressed"
            onClick={onRetry}
          >
            Try Again
          </button>
        </div>
      ) : !currentProfile ? (
        <div className="bg-lavender border-[2.5px] border-ink rounded-[30px] shadow-hard p-7 text-center">
          <h2 className="mt-0 mb-2 text-[26px] font-bold">You&apos;re all caught up</h2>
          <p className="mt-0 mb-[22px] text-base text-muted">
            No more profiles left in your feed right now. Check out your mutual matches!
          </p>
          <button
            type="button"
            className="bg-pink text-ink border-[2.5px] border-ink rounded-full px-7 py-3.5 text-[17px] font-bold shadow-hard transition-all duration-150 hover:-translate-x-px hover:-translate-y-px active:translate-x-[3px] active:translate-y-[4px] active:shadow-hard-pressed"
            onClick={onOpenMatches}
          >
            View Matches
          </button>
        </div>
      ) : (
        <div className="flex-1 flex flex-col items-center justify-center gap-5">
          <div className="relative w-full max-w-[400px] h-[500px]">
            {nextProfile && (
              <div
                className="absolute inset-0 z-[1] bg-lavender border-[2.5px] border-ink rounded-[30px] overflow-hidden flex flex-col scale-95 translate-y-3.5 pointer-events-none"
                aria-hidden="true"
              >
                <div className="h-[56%] bg-pastel-pink border-b-[2.5px] border-ink" />
              </div>
            )}
            <SwipeCard
              key={currentProfile.id}
              profile={currentProfile}
              exitDirection={exitDirection}
              onSwipe={triggerSwipe}
              disabled={submitting}
            />
          </div>

          <div className="flex items-center justify-center gap-7">
            <button
              type="button"
              className="w-16 h-16 rounded-full border-[2.5px] border-ink bg-white text-danger inline-flex items-center justify-center shadow-hard-sm transition-all duration-150 hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-hard-pressed disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label={`Pass on ${currentProfile.name}`}
              disabled={submitting}
              onClick={() => triggerSwipe('pass')}
            >
              <X size={28} strokeWidth={2.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="w-16 h-16 rounded-full border-[2.5px] border-ink bg-pink text-ink inline-flex items-center justify-center shadow-hard-sm transition-all duration-150 hover:-translate-x-px hover:-translate-y-px active:translate-x-0.5 active:translate-y-0.5 active:shadow-hard-pressed disabled:opacity-50 disabled:cursor-not-allowed"
              aria-label={`Like ${currentProfile.name}`}
              disabled={submitting}
              onClick={() => triggerSwipe('like')}
            >
              <Heart size={28} strokeWidth={2.75} aria-hidden="true" />
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
