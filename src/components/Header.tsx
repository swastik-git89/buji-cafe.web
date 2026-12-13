import { Coffee, Moon, Sun } from 'lucide-react';

type HeaderProps = {
  night: boolean;
  onToggleNight: () => void;
};

const NAV = [
  { href: '#story', label: 'Our Story' },
  { href: '#menu', label: 'Menu' },
  { href: '#gallery', label: 'Memory Wall' },
  { href: '#events', label: 'Events' },
  { href: '#visit', label: 'Visit Us' },
];

export default function Header({ night, onToggleNight }: HeaderProps) {
  return (
    <header className="theme-header sticky top-0 z-40 bg-cream-100/90 backdrop-blur border-b border-coffee-700/10">
      <div className="mx-auto max-w-6xl px-4 h-16 flex items-center justify-between gap-4">
        <a href="#top" className="flex items-center gap-2.5 min-w-0">
          <span className="grid place-items-center w-10 h-10 rounded-full bg-coffee-700 text-cream-100 shrink-0">
            <Coffee className="w-5 h-5" aria-hidden />
          </span>
          <span className="font-serif font-semibold text-xl text-coffee-700 night:text-cream-100 truncate theme-heading">
            Buji Cafe
          </span>
        </a>

        <nav className="hidden md:flex items-center gap-6" aria-label="Main navigation">
          {NAV.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-semibold text-coffee-600 hover:text-terracotta-400 transition-colors theme-muted"
            >
              {item.label}
            </a>
          ))}
        </nav>

        <div className="flex items-center gap-2">
          <button
            type="button"
            onClick={onToggleNight}
            aria-pressed={night}
            aria-label={night ? 'Switch to day mode' : 'Switch to evening mode'}
            className="group flex items-center gap-2 rounded-full border border-coffee-700/20 bg-cream-50 px-3 py-2 text-sm font-semibold text-coffee-600 hover:border-terracotta-400 hover:text-terracotta-400 transition-colors theme-card"
          >
            {night ? (
              <Sun className="w-4 h-4 text-glow" aria-hidden />
            ) : (
              <Moon className="w-4 h-4" aria-hidden />
            )}
            <span className="hidden sm:inline">{night ? 'Day' : 'Evening'}</span>
          </button>
          <a
            href="#reserve"
            className="hidden sm:inline-flex items-center rounded-full bg-terracotta-400 px-4 py-2 text-sm font-bold text-cream-50 shadow hover:bg-terracotta-500 transition-colors"
          >
            Reserve a Table
          </a>
        </div>
      </div>
    </header>
  );
}
