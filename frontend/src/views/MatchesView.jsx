import { BrandLogo } from '../components/BrandLogo.jsx';
import { Avatar } from '../components/Avatar.jsx';

// Mutual matches list view
export function MatchesView({ matches, onGoDiscover }) {
  return (
    <section aria-label="Matches">
      <header className="page-header">
        <div>
          <BrandLogo />
          <h1 className="page-title">Matches</h1>
          <p className="page-subtitle">Only mutual likes appear here.</p>
        </div>
      </header>

      {matches.length === 0 ? (
        <div className="card-highlighted" style={{ textAlign: 'center' }}>
          <h2 style={{ margin: '0 0 8px', fontSize: 24 }}>No matches yet</h2>
          <p className="page-subtitle" style={{ marginBottom: 20 }}>
            Swipe right on people you like in Discover. If they like you too, you&apos;ll match here.
          </p>
          <button type="button" className="btn-primary" onClick={onGoDiscover}>
            Start Discovering
          </button>
        </div>
      ) : (
        <>
          <p className="section-label">Mutual Matches ({matches.length})</p>
          <div className="matches-list">
            {matches.map((match, idx) => (
              <article key={match.id} className="match-row">
                <Avatar name={match.name} photo={match.photo} badge="Match" index={idx} />
                <div className="match-row__info">
                  <h2 className="match-row__name">
                    {match.name}, {match.age}
                  </h2>
                  <p className="match-row__meta">{match.location}</p>
                  <p className="match-row__bio">{match.bio}</p>
                </div>
              </article>
            ))}
          </div>
        </>
      )}
    </section>
  );
}
