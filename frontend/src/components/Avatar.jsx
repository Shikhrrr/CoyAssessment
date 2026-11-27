import { useState } from 'react';

const PASTELS = ['var(--pastel-blue)', 'var(--surface-lavender)', 'var(--pastel-pink)', 'var(--pastel-peach)'];

// Circular avatar with pastel initial fallback and optional bottom pill badge
export function Avatar({ name, photo, badge, index = 0, size = 72 }) {
  const [imgFailed, setImgFailed] = useState(false);
  const bg = PASTELS[index % PASTELS.length];
  const initial = (name?.[0] || '?').toUpperCase();

  return (
    <div className="avatar-wrap" style={{ width: size, height: size }}>
      <div className="avatar-circle" style={{ backgroundColor: bg }}>
        {photo && !imgFailed ? (
          <img src={photo} alt={name} onError={() => setImgFailed(true)} />
        ) : (
          <span>{initial}</span>
        )}
      </div>
      {badge ? (
        <span className="avatar-badge">
          {badge}
          <span className="avatar-badge__dot" aria-hidden="true" />
        </span>
      ) : null}
    </div>
  );
}
