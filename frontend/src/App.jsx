import { useCallback, useEffect, useState } from 'react';
import { fetchFeed, fetchMatches, sendSwipe } from './api/discoveryApi.js';
import { BottomNav } from './components/BottomNav.jsx';
import { MatchModal } from './components/MatchModal.jsx';
import { HomeView } from './views/HomeView.jsx';
import { DiscoverView } from './views/DiscoverView.jsx';
import { MatchesView } from './views/MatchesView.jsx';

// Root application orchestrating tabs, feed/match state, and match modal
export function App() {
  const [activeTab, setActiveTab] = useState('discover');
  const [profiles, setProfiles] = useState([]);
  const [matches, setMatches] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [newMatch, setNewMatch] = useState(null);

  const loadData = useCallback(async () => {
    setLoading(true);
    setError('');
    try {
      const [feedData, matchesData] = await Promise.all([fetchFeed(), fetchMatches()]);
      setProfiles(feedData);
      setMatches(matchesData);
    } catch (err) {
      setError(err.message || 'Unable to connect to server');
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadData();
  }, [loadData]);

  const handleSwipe = useCallback(async (profileId, action) => {
    try {
      const result = await sendSwipe(profileId, action);
      setProfiles((prev) => prev.filter((p) => p.id !== profileId));
      if (result.matched && result.profile) {
        setMatches((prev) => [result.profile, ...prev]);
        setNewMatch(result.profile);
      }
    } catch (err) {
      setError(err.message || 'Swipe failed');
    }
  }, []);

  const handleViewMatches = useCallback(() => {
    setNewMatch(null);
    setActiveTab('matches');
  }, []);

  return (
    <>
      <main className="min-h-dvh max-w-[540px] md:max-w-[880px] mx-auto px-6 pt-5 md:pt-7 pb-[calc(108px+env(safe-area-inset-bottom))] flex flex-col">
        {activeTab === 'home' && <HomeView />}
        {activeTab === 'discover' && (
          <DiscoverView
            profiles={profiles}
            loading={loading}
            error={error}
            onRetry={loadData}
            onSwipe={handleSwipe}
            onOpenMatches={() => setActiveTab('matches')}
            modalOpen={Boolean(newMatch)}
          />
        )}
        {activeTab === 'matches' && (
          <MatchesView matches={matches} onGoDiscover={() => setActiveTab('discover')} />
        )}
      </main>

      <BottomNav activeTab={activeTab} onChange={setActiveTab} matchCount={matches.length} />
      <MatchModal
        matchProfile={newMatch}
        onClose={() => setNewMatch(null)}
        onViewMatches={handleViewMatches}
      />
    </>
  );
}
