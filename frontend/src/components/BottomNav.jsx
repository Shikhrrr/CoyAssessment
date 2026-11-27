import { Compass, Home, MessageCircle } from 'lucide-react';

const NAV_ITEMS = [
  { id: 'home', label: 'Home', Icon: Home },
  { id: 'discover', label: 'Discover', Icon: Compass },
  { id: 'matches', label: 'Matches', Icon: MessageCircle },
];

// Fixed bottom navigation bar with three equally spaced tabs
export function BottomNav({ activeTab, onChange, matchCount }) {
  return (
    <nav
      className="fixed inset-x-0 bottom-0 z-20 grid grid-cols-3 bg-white border-t-2 border-ink px-4 pt-2.5 pb-[calc(10px+env(safe-area-inset-bottom))] md:max-w-[880px] md:left-1/2 md:-translate-x-1/2 md:border-x-2 md:rounded-t-3xl"
      aria-label="Primary"
    >
      {NAV_ITEMS.map(({ id, label, Icon }) => {
        const isActive = activeTab === id;
        return (
          <button
            key={id}
            type="button"
            className={`flex flex-col items-center gap-1.5 text-[13px] ${
              isActive ? 'text-ink font-bold' : 'text-muted font-semibold'
            }`}
            aria-current={isActive ? 'page' : undefined}
            onClick={() => onChange(id)}
          >
            <span
              className={`inline-flex items-center justify-center px-[18px] py-1.5 rounded-full border-[2.5px] transition-all duration-150 ${
                isActive ? 'bg-pink border-ink shadow-hard-sm' : 'border-transparent'
              }`}
            >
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
