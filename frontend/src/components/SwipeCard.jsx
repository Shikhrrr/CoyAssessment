import { useEffect, useRef, useState } from 'react';
import { MapPin } from 'lucide-react';

const INTEREST_PASTELS = ['bg-pastel-pink', 'bg-pastel-blue', 'bg-pastel-peach', 'bg-lavender'];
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
      className="absolute inset-0 z-[2] bg-surface border-[2.5px] border-ink rounded-[30px] shadow-hard overflow-hidden flex flex-col select-none touch-none will-change-transform cursor-grab active:cursor-grabbing"
      onPointerDown={handlePointerDown}
      onPointerMove={handlePointerMove}
      onPointerUp={handlePointerEnd}
      onPointerCancel={handlePointerEnd}
      style={{
        transform: `translate3d(${offset.x}px, ${offset.y}px, 0) rotate(${rotation}deg)`,
        transition: isDragging ? 'none' : 'transform 0.28s cubic-bezier(0.22, 1, 0.36, 1)',
      }}
    >
      <div className="relative h-[56%] bg-pastel-pink overflow-hidden border-b-[2.5px] border-ink">
        {profile.photo && !imgFailed ? (
          <img
            className="w-full h-full object-cover block pointer-events-none"
            src={profile.photo}
            alt={`${profile.name}, ${profile.age}`}
            draggable={false}
            onError={() => setImgFailed(true)}
          />
        ) : (
          <div className="w-full h-full flex items-center justify-center text-7xl font-extrabold">
            {profile.name[0].toUpperCase()}
          </div>
        )}
        {likeOpacity > 0.05 && (
          <span
            className="absolute top-5 left-5 px-[18px] py-2 rounded-full border-[2.5px] border-ink bg-pink text-ink text-lg font-extrabold tracking-wider shadow-hard-sm -rotate-8 pointer-events-none"
            style={{ opacity: likeOpacity }}
          >
            LIKE
          </span>
        )}
        {passOpacity > 0.05 && (
          <span
            className="absolute top-5 right-5 px-[18px] py-2 rounded-full border-[2.5px] border-ink bg-white text-danger text-lg font-extrabold tracking-wider shadow-hard-sm rotate-8 pointer-events-none"
            style={{ opacity: passOpacity }}
          >
            PASS
          </span>
        )}
      </div>

      <div className="flex-1 px-[22px] py-5 flex flex-col gap-2 bg-white">
        <h2 className="m-0 text-[26px] font-extrabold tracking-tight">
          {profile.name}, {profile.age}
        </h2>
        <span className="inline-flex items-center gap-1.5 text-sm font-semibold text-muted">
          <MapPin size={15} strokeWidth={2.25} aria-hidden="true" />
          {profile.location}
        </span>
        <p className="mt-1 mb-0 text-[15px] leading-snug text-ink">{profile.bio}</p>
        <div className="flex flex-wrap gap-2 mt-auto pt-1.5">
          {profile.interests.map((interest, idx) => (
            <span
              key={interest}
              className={`px-3 py-1.5 rounded-full text-[13px] font-bold text-ink ${
                INTEREST_PASTELS[idx % INTEREST_PASTELS.length]
              }`}
            >
              {interest}
            </span>
          ))}
        </div>
      </div>
    </article>
  );
}
