import { useState } from 'react';
import { Leaf, Drumstick, Sparkles } from 'lucide-react';
import { MENU, type MenuCategory } from '../data/cafeData';
import { useFadeIn } from '../lib/hooks';

function VegMark({ veg }: { veg: boolean }) {
  const color = veg ? 'text-sage-500' : 'text-terracotta-500';
  const title = veg ? 'Vegetarian' : 'Non-vegetarian';
  return (
    <span
      role="img"
      aria-label={title}
      title={title}
      className={`inline-flex items-center justify-center w-5 h-5 rounded-sm border-2 ${veg ? 'border-sage-500' : 'border-terracotta-500'} ${color}`}
    >
      {veg ? <Leaf className="w-3 h-3" aria-hidden /> : <Drumstick className="w-3 h-3" aria-hidden />}
    </span>
  );
}

function MenuList({ category }: { category: MenuCategory }) {
  return (
    <div>
      <p className="font-hand text-xl text-sage-600 mb-5 rotate-[-0.5deg]">{category.note}</p>
      <ul className="grid sm:grid-cols-2 gap-4">
        {category.items.map((item) => (
          <li
            key={item.name}
            className="theme-card bg-cream-50 border border-coffee-700/10 rounded-2xl p-4 shadow-sm hover:shadow-md hover:-translate-y-0.5 transition-all"
          >
            <div className="flex items-start justify-between gap-3">
              <div className="flex items-start gap-2.5 min-w-0">
                <span className="mt-0.5">
                  <VegMark veg={item.veg} />
                </span>
                <h3 className="font-serif font-semibold text-lg leading-snug text-coffee-700 theme-heading">
                  {item.name}
                </h3>
              </div>
              <span className="font-serif font-bold text-terracotta-400 whitespace-nowrap">
                ₹{item.price}
              </span>
            </div>
            <p className="mt-2 text-sm leading-relaxed text-coffee-600 theme-muted">{item.desc}</p>
            {item.special && (
              <span className="mt-3 inline-flex items-center gap-1.5 rounded-full bg-glow/25 border border-glow/60 px-3 py-1 text-xs font-bold text-coffee-700">
                <Sparkles className="w-3.5 h-3.5 text-terracotta-400" aria-hidden />
                Buji Special
              </span>
            )}
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function Menu() {
  const [active, setActive] = useState<MenuCategory['id']>('coffee');
  const { ref, visible } = useFadeIn<HTMLElement>();
  const category = MENU.find((c) => c.id === active) ?? MENU[0];

  return (
    <section
      id="menu"
      ref={ref}
      className={`fade-section ${visible ? 'is-visible' : ''} scroll-mt-20`}
    >
      <div className="mx-auto max-w-6xl px-4 py-16 md:py-24">
        <div className="text-center mb-10">
          <p className="font-hand text-2xl text-terracotta-400 mb-1">made slow, served warm</p>
          <h2 className="font-serif text-4xl md:text-5xl font-semibold text-coffee-700 theme-heading">
            The Menu
          </h2>
        </div>

        <div
          className="flex flex-wrap justify-center gap-2 mb-8"
          role="tablist"
          aria-label="Menu categories"
        >
          {MENU.map((cat) => {
            const selected = cat.id === active;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={selected}
                onClick={() => setActive(cat.id)}
                className={`inline-flex items-center gap-2 rounded-full px-5 py-2.5 text-sm md:text-base font-bold border-2 transition-all ${
                  selected
                    ? 'bg-coffee-700 border-coffee-700 text-cream-100 shadow-md'
                    : 'bg-cream-50 border-coffee-700/15 text-coffee-600 hover:border-terracotta-400 hover:text-terracotta-400 theme-card'
                }`}
              >
                <span aria-hidden>{cat.emoji}</span>
                {cat.label}
              </button>
            );
          })}
        </div>

        <div role="tabpanel" aria-label={`${category.label} menu`}>
          <MenuList category={category} />
        </div>

        <p className="mt-8 text-center font-hand text-xl text-coffee-500 theme-muted">
          prices are in rupees and include everything. no extra charges, no surprises.
        </p>
      </div>
    </section>
  );
}
