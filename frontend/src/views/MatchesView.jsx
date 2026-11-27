import { BrandLogo } from '../components/BrandLogo.jsx';
import { Avatar } from '../components/Avatar.jsx';

// Mutual matches list view
export function MatchesView({ matches, onGoDiscover }) {
  return (
    <section aria-label="Matches">
      <header className="flex items-center justify-between mb-5">
        <div>
          <BrandLogo />
          <h1 className="mt-2 mb-1 text-4xl md:text-5xl font-extrabold tracking-tight leading-[1.08]">
            Matches
          </h1>
          <p className="m-0 text-base text-muted">Only mutual likes appear here.</p>
        </div>
      </header>

      {matches.length === 0 ? (
        <div className="bg-lavender border-[2.5px] border-ink rounded-[30px] shadow-hard p-7 text-center">
          <h2 className="mt-0 mb-2 text-2xl font-bold">No matches yet</h2>
          <p className="mt-0 mb-5 text-base text-muted">
            Swipe right on people you like in Discover. If they like you too, you&apos;ll match here.
          </p>
          <button
            type="button"
            className="bg-pink text-ink border-[2.5px] border-ink rounded-full px-7 py-3.5 text-[17px] font-bold shadow-hard transition-all duration-150 hover:-translate-x-px hover:-translate-y-px active:translate-x-[3px] active:translate-y-[4px] active:shadow-hard-pressed"
            onClick={onGoDiscover}
          >
            Start Discovering
          </button>
        </div>
      ) : (
        <>
          <p className="text-xs font-extrabold tracking-widest uppercase text-muted mt-3 mb-1">
            Mutual Matches ({matches.length})
          </p>
          <div className="flex flex-col">
            {matches.map((match, idx) => (
              <article
                key={match.id}
                className="flex items-center gap-4 py-[18px] border-b-[1.5px] border-divider last:border-b-0"
              >
                <Avatar name={match.name} photo={match.photo} badge="Match" index={idx} />
                <div className="flex-1 min-w-0">
                  <h2 className="m-0 text-xl font-bold">
                    {match.name}, {match.age}
                  </h2>
                  <p className="mt-0.5 mb-0 text-sm font-semibold text-muted">{match.location}</p>
                  <p className="mt-1 mb-0 text-sm text-muted truncate">{match.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
