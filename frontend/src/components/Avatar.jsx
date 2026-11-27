import { useState } from 'react';

const PASTELS = ['bg-pastel-blue', 'bg-lavender', 'bg-pastel-pink', 'bg-pastel-peach'];

// Circular avatar with pastel initial fallback and optional bottom pill badge
export function Avatar({ name, photo, badge, index = 0, size = 72 }) {
  const [imgFailed, setImgFailed] = useState(false);
  const bgClass = PASTELS[index % PASTELS.length];
  const initial = (name?.[0] || '?').toUpperCase();

  return (
    <div className="relative shrink-0" style={{ width: size, height: size }}>
      <div
        className={`w-full h-full rounded-full overflow-hidden flex items-center justify-center text-[26px] font-extrabold text-ink ${bgClass}`}
      >
        {photo && !imgFailed ? (
          <img className="w-full h-full object-cover" src={photo} alt={name} onError={() => setImgFailed(true)} />
        ) : (
          <span>{initial}</span>
        )}
      </div>
      {badge ? (
        <span className="absolute left-1/2 -bottom-1.5 -translate-x-1/2 bg-white rounded-full px-2 py-0.5 text-[11px] font-bold shadow-soft whitespace-nowrap inline-flex items-center gap-1">
          {badge}
          <span className="w-1.5 h-1.5 rounded-full bg-pink" aria-hidden="true" />
        </span>
      ) : null}
    </div>
  );
}
