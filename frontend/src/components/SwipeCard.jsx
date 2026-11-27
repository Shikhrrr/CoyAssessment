import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

const INTEREST_PASTELS = ['var(--pastel-pink)', 'var(--pastel-blue)', 'var(--pastel-peach)', 'var(--surface-lavender)'];
const SWIPE_THRESHOLD = 90;

// Draggable profile card supporting touch/mouse gestures and programmatic swipe animations
export function SwipeCard({ profile, exitDirection, onSwipe, disabled }) {
  const [offset, setOffset] = useState({ x: 0, y: 0 });
  const [isDragging, setIsDragging] = useState(false);
  const [imgFailed, setImgFailed] = useState(false);
  const startRef = useRef({ x: 0, y: 0 });

  useEffect(() => {
    if (exitDirection === 'like') {
      setOffset({ x: 480, y: 24 });
    } else if (exitDirection === 'pass') {
      setOffset({ x: -480, y: 24 });
    }
  }, [exitDirection]);

  const handlePointerDown = (e) => {
    if (disabled || exitDirection) return;
    e.currentTarget.setPointerCapture(e.pointerId);
    startRef.current = { x: e.clientX, y: e.clientY };
    setIsDragging(true);
  };

  const handlePointerMove = (e) => {
    if (!isDragging) return;
    setOffset({
      x: e.clientX - startRef.current.x,
      y: (e.clientY - startRef.current.y) * 0.35,
    });
  };

  const handlePointerEnd = () => {
    if (!isDragging) return;
    setIsDragging(false);
    if (offset.x >= SWIPE_THRESHOLD) {
      onSwipe('like');
    } else if (offset.x <= -SWIPE_THRESHOLD) {
      onSwipe('pass');
    } else {
      setOffset({ x: 0, y: 0 });
    }
  };

  const rotation = offset.x * 0.05;
  const likeOpacity = Math.min(1, Math.max(0, (offset.x - 20) / 80));
  const passOpacity = Math.min(1, Math.max(0, (-offset.x - 20) / 80));

  return (
    <article
      className="swipe-card swipe-card--front"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${rotation}deg)`,
        transition: isDragging ? 'none' : 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div className="swipe-card__media">
        {profile.photo && !imgFailed ? (
          <img
            className="swipe-card__img"
            src={profile.photo}
            alt={`${profile.name}, ${profile.age}`}
            draggable={false}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="swipe-card__fallback">{profile.name[0].toUpperCase()}</div>
        )}
        {likeOpacity > 0.05 && (
          <span className="swipe-stamp swipe-stamp--like" style={{ opacity: likeOpacity }}>
            LIKE
          </span>
        )}
        {passOpacity > 0.05 && (
          <span className="swipe-stamp swipe-stamp--pass" style={{ opacity: passOpacity }}>
            PASS
          </span>
        )}
      </div>

      <div className="swipe-card__body">
        <h2 className="swipe-card__title">
          {profile.name}, {profile.age}
        </h2>
        <span className="swipe-card__location">
          <MapPin size={15} strokeWidth={2.25} aria-hidden="true" />
          {profile.location}
        </span>
        <p className="swipe-card__bio">{profile.bio}</p>
        <div className="interest-list">
          {profile.interests.map((interest, idx) => (
            <span
              key={interest}
              className="interest-pill"
              style={{ backgroundColor: INTEREST_PASTELS[idx % INTEREST_PASTELS.length] }}
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
