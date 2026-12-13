import { useScrollProgress } from '../lib/hooks';

export default function ScrollCup() {
  const progress = useScrollProgress();
  const fillHeight = Math.round(progress * 100);

  return (
    <div
      className="fixed right-3 top-1/2 -translate-y-1/2 z-30 hidden sm:block pointer-events-none"
      aria-hidden
    >
      <svg viewBox="0 0 48 56" className="w-10 h-12 drop-shadow">
        <defs>
          <clipPath id="cup-clip">
            <path d="M8 8h26v30a10 10 0 0 1-10 10H18A10 10 0 0 1 8 38V8Z" />
          </clipPath>
        </defs>
        {/* cup outline */}
        <path
          d="M8 8h26v30a10 10 0 0 1-10 10H18A10 10 0 0 1 8 38V8Z"
          fill="#FDF9F1"
          stroke="#4A2E22"
          strokeWidth="2.5"
        />
        <path
          d="M34 14h4a6 6 0 0 1 0 12h-4"
          fill="none"
          stroke="#4A2E22"
          strokeWidth="2.5"
          strokeLinecap="round"
        />
        {/* coffee fill rises with scroll */}
        <g clipPath="url(#cup-clip)">
          <rect
            className="scroll-cup-fill"
            x="8"
            y={48 - (fillHeight / 100) * 40}
            width="26"
            height="40"
            fill="#4A2E22"
          />
        </g>
        <ellipse cx="21" cy="8" rx="13" ry="3.5" fill="#F6EDE0" stroke="#4A2E22" strokeWidth="2" />
        <ellipse cx="21" cy="8" rx="13" ry="3.5" fill="none" stroke="#4A2E22" strokeWidth="1" opacity="0.4" />
      </svg>
    </div>
  );
}
