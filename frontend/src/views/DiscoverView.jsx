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
      <header className="page-header">
        <div>
          <BrandLogo />
          <h1 className="page-title">Discover</h1>
        </div>
      </header>

      {loading ? (
        <div className="card-standard">
          <p className="page-subtitle">Finding people near you...</p>
        </div>
      ) : error ? (
        <div className="card-highlighted">
          <h2 style={{ margin: '0 0 8px' }}>Couldn&apos;t load profiles</h2>
          <p className="page-subtitle" style={{ marginBottom: 16 }}>
            {error}
          </p>
          <button type="button" className="btn-primary" onClick={onRetry}>
            Try Again
          </button>
        </div>
      ) : !currentProfile ? (
        <div className="card-highlighted" style={{ textAlign: 'center' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 26 }}>You&apos;re all caught up</h2>
          <p className="page-subtitle" style={{ marginBottom: 22 }}>
            No more profiles left in your feed right now. Check out your mutual matches!
          </p>
          <button type="button" className="btn-primary" onClick={onOpenMatches}>
            View Matches
          </button>
        </div>
      ) : (
        <div className="discover-stage">
          <div className="card-stack">
            {nextProfile && (
              <div className="swipe-card swipe-card--behind" aria-hidden="true">
                <div className="swipe-card__media" />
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

          <div className="swipe-actions">
            <button
              type="button"
              className="circle-action circle-action--pass"
              aria-label={`Pass on ${currentProfile.name}`}
              disabled={submitting}
              onClick={() => triggerSwipe('pass')}
            >
              <X size={28} strokeWidth={2.75} aria-hidden="true" />
            </button>
            <button
              type="button"
              className="circle-action circle-action--like"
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
