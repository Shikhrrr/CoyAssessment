import { Compass, Home, MessageCircle } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'discover', label: 'Discover', Icon: Compass },
  { id: 'matches', label: 'Matches', Icon: MessageCircle },
];

// Fixed bottom navigation bar with three equally spaced tabs
export function BottomNav({ activeTab, onChange, matchCount }) {
  return (
    <nav className="bottom-nav" aria-label="Primary">
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            className={`bottom-nav__item ${isActive ? 'bottom-nav__item--active' : ''}`}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onChange(id)}
          >
            <span className="bottom-nav__pill">
              <Icon size={22} strokeWidth={2.25} aria-hidden="true" />
            </span>
            <span>
              {label}
              {id === 'matches' && matchCount > 0 ? ` (${matchCount})` : ''}
            </span>
          </button>
        );
      })}
    </nav>
  );
}
