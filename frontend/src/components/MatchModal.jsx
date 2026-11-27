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
    <dialog
      ref={dialogRef}
      className="match-dialog border-0 p-0 bg-transparent max-w-[380px] w-[calc(100%-32px)] m-auto"
      closedby="any"
      aria-labelledby="match-title"
    >
      {matchProfile && (
        <div className="bg-lavender border-[2.5px] border-ink rounded-[30px] shadow-hard px-6 py-7 text-center flex flex-col items-center gap-3.5">
          <Avatar name={matchProfile.name} photo={matchProfile.photo} badge="Match" size={96} />
          <h1 id="match-title" className="text-[32px] font-extrabold tracking-tight leading-tight m-0">
            It&apos;s a match!
          </h1>
          <p className="text-base text-ink m-0">
            You and <strong>{matchProfile.name}</strong> liked each other.
          </p>
          <div className="flex flex-col w-full gap-2.5 mt-1.5">
            <button
              type="button"
              className="bg-pink text-ink border-[2.5px] border-ink rounded-full px-7 py-3.5 text-[17px] font-bold shadow-hard transition-all duration-150 hover:-translate-x-px hover:-translate-y-px active:translate-x-[3px] active:translate-y-[4px] active:shadow-hard-pressed"
              autoFocus
              onClick={onViewMatches}
            >
              View Matches
            </button>
            <button
              type="button"
              className="bg-white text-ink border-[2.5px] border-ink rounded-full px-6 py-[13px] text-[17px] font-bold shadow-hard-sm transition-all duration-150 active:translate-x-0.5 active:translate-y-0.5 active:shadow-hard-pressed"
              onClick={() => dialogRef.current?.close()}
            >
              Keep Swiping
            </button>
          </div>
        </div>
      )}
    </dialog>
  );
}
