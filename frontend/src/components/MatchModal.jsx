import { useEffect, useRef } from 'react';
import { Avatar } from './Avatar.jsx';

// Native modal dialog celebrating a mutual match
export function MatchModal({ matchProfile, onClose, onViewMatches }) {
  const dialogRef = useRef(null);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    if (matchProfile && !dialog.open) {
      dialog.showModal();
    } else if (!matchProfile && dialog.open) {
      dialog.close();
    }
  }, [matchProfile]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;

    const handleClose = () => {
      dialog.returnValue = '';
      onClose();
    };
    dialog.addEventListener('close', handleClose);

    // Light-dismiss fallback for browsers without closedBy support (e.g., Safari)
    if (!('closedBy' in HTMLDialogElement.prototype)) {
      let pressedOutside = false;
      const isOutside = (e) => {
        const r = dialog.getBoundingClientRect();
        return e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom;
      };
      const onDown = (e) => {
        pressedOutside = isOutside(e);
      };
      const onUp = (e) => {
        if (pressedOutside && isOutside(e)) dialog.close();
      };
      dialog.addEventListener('pointerdown', onDown);
      dialog.addEventListener('pointerup', onUp);
      return () => {
        dialog.removeEventListener('close', handleClose);
        dialog.removeEventListener('pointerdown', onDown);
        dialog.removeEventListener('pointerup', onUp);
      };
    }

    return () => dialog.removeEventListener('close', handleClose);
  }, [onClose]);

  return (
    <dialog ref={dialogRef} className="match-dialog" closedby="any" aria-labelledby="match-title">
      {matchProfile && (
        <div className="match-dialog__card">
          <Avatar name={matchProfile.name} photo={matchProfile.photo} badge="Match" size={96} />
          <h1 id="match-title" className="page-title" style={{ fontSize: 32, margin: 0 }}>
            It&apos;s a match!
          </h1>
          <p className="page-subtitle" style={{ color: 'var(--text-primary)' }}>
            You and <strong>{matchProfile.name}</strong> liked each other.
          </p>
          <div className="match-dialog__actions">
            <button type="button" className="btn-primary" autoFocus onClick={onViewMatches}>
              View Matches
            </button>
            <button type="button" className="btn-secondary" onClick={() => dialogRef.current?.close()}>
              Keep Swiping
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
