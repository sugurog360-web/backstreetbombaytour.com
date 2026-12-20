import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { WALK_CATEGORIES, WALKS, type WalkCategory, type WalkRoute } from '../data/tours';
import { SafeImage } from './SafeImage';

interface WalksSectionProps {
  onOpenWalk: (walk: WalkRoute) => void;
  onQuickEnquire: (walkTitle: string) => void;
}

export function WalksSection({ onOpenWalk, onQuickEnquire }: WalksSectionProps) {
  const [category, setCategory] = useState<WalkCategory>('all');

  const isAll = category === 'all';
  const filteredWalks = isAll
    ? WALKS
    : WALKS.filter((walk) => walk.category === category);

  const featuredWalk = isAll ? WALKS[0] : null;
  const photoPair = isAll ? WALKS.slice(1, 3) : [];
  const plateWalks = isAll ? WALKS.slice(3) : filteredWalks;

  return (
    <section
      id="walks"
      className="scroll-mt-16 bg-[#F8F5EE] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        {/* Heading + interactive filter tabs */}
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-xl">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[#18201E] sm:text-5xl text-balance">
              Mumbai, one street at a time
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525B57]">
              Nine place-led walks, from the suburban train to the Worli shore. Select any route to
              read the itinerary details.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter walks by neighbourhood focus"
            className="flex flex-wrap items-center gap-1 self-start rounded-md border border-[#DCD5C7] bg-[#EFECE4] p-1"
          >
            {WALK_CATEGORIES.map((tab) => {
              const active = category === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setCategory(tab.id)}
                  className={`min-h-9 rounded px-3.5 py-1.5 text-xs font-medium transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                    active
                      ? 'bg-[#FFFDF8] text-[#12413F] shadow-xs'
                      : 'text-[#525B57] hover:text-[#18201E]'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        </div>

        {/* All Walks: Featured editorial split */}
        {featuredWalk && (
          <article className="mt-12 grid overflow-hidden rounded-lg border border-[#DCD5C7] bg-[#FFFDF8] transition-all duration-200 hover:border-[#12413F]/35 hover:shadow-md lg:grid-cols-12 lg:items-stretch">
            <button
              type="button"
              onClick={() => onOpenWalk(featuredWalk)}
              aria-label={`View details for ${featuredWalk.title}`}
              className="relative aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:min-h-[400px] overflow-hidden bg-[#12413F] text-left cursor-pointer"
            >
              <SafeImage
                src={featuredWalk.image}
                alt={featuredWalk.imageAlt}
                fallbackTitle={featuredWalk.title}
                className="h-full w-full object-cover transition-transform duration-500 hover:scale-[1.03]"
              />
            </button>

            <div className="flex flex-col justify-between p-6 sm:p-8 lg:col-span-5 lg:p-10">
              <div>
                <p className="text-xs font-medium text-[#525B57] tabular-nums">
                  <span>Route {featuredWalk.index}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{featuredWalk.zone}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{featuredWalk.duration}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{featuredWalk.gallery.length} photos</span>
                </p>

                <h3 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#18201E]">
                  {featuredWalk.title}
                </h3>

                <p className="mt-4 text-[15px] leading-relaxed text-[#525B57]">
                  {featuredWalk.description}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-4 border-t border-[#DCD5C7] pt-5 text-sm">
                  <div>
                    <dt className="text-xs font-medium text-[#525B57]">Best time</dt>
                    <dd className="mt-1 font-medium text-[#18201E]">{featuredWalk.bestTime}</dd>
                  </div>
                  <div>
                    <dt className="text-xs font-medium text-[#525B57]">Finishing near</dt>
                    <dd className="mt-1 font-medium text-[#18201E]">CST Station</dd>
                  </div>
                </dl>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onOpenWalk(featuredWalk)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#12413F] px-5 py-2.5 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#0D302E] whitespace-nowrap cursor-pointer"
                >
                  <span>View route details</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
                <button
                  type="button"
                  onClick={() => onQuickEnquire(featuredWalk.title)}
                  className="text-sm font-medium text-[#12413F] underline underline-offset-4 transition-colors hover:text-[#0D302E] whitespace-nowrap cursor-pointer"
                >
                  Enquire directly
                </button>
              </div>
            </div>
          </article>
        )}

        {/* All Walks: Balanced 2-column photo pair */}
        {photoPair.length > 0 && (
          <div className="mt-8 grid gap-8 md:grid-cols-2">
            {photoPair.map((walk) => (
              <article
                key={walk.id}
                className="group flex flex-col overflow-hidden rounded-lg border border-[#DCD5C7] bg-[#FFFDF8] transition-all duration-200 hover:border-[#12413F]/35 hover:shadow-md"
              >
                <button
                  type="button"
                  onClick={() => onOpenWalk(walk)}
                  className="relative aspect-[4/3] w-full overflow-hidden bg-[#12413F] text-left cursor-pointer"
                  aria-label={`View details for ${walk.title}`}
                >
                  <SafeImage
                    src={walk.image}
                    alt={walk.imageAlt}
                    fallbackTitle={walk.title}
                    className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-[1.03]"
                  />
                </button>

                <div className="flex flex-1 flex-col justify-between p-6 sm:p-7">
                  <div>
                    <p className="text-xs font-medium text-[#525B57] tabular-nums">
                      <span>Route {walk.index}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{walk.zone}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{walk.duration}</span>
                      <span className="mx-2" aria-hidden="true">·</span>
                      <span>{walk.gallery.length} photos</span>
                    </p>
                    <h3 className="mt-2 font-display text-3xl font-semibold tracking-tight text-[#18201E]">
                      {walk.title}
                    </h3>
                    <p className="mt-2.5 text-sm leading-relaxed text-[#525B57]">
                      {walk.summary}
                    </p>
                  </div>

                  <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#DCD5C7] pt-4">
                    <button
                      type="button"
                      onClick={() => onOpenWalk(walk)}
                      className="inline-flex min-h-10 items-center gap-1.5 text-sm font-medium text-[#12413F] underline underline-offset-4 hover:text-[#0D302E] whitespace-nowrap cursor-pointer"
                    >
                      <span>Route notes</span>
                      <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                    </button>
                    <button
                      type="button"
                      onClick={() => onQuickEnquire(walk.title)}
                      className="text-xs font-medium text-[#525B57] transition-colors hover:text-[#12413F] whitespace-nowrap cursor-pointer"
                    >
                      Add to enquiry
                    </button>
                  </div>
                </div>
              </article>
            ))}
          </div>
        )}

        {/* Remaining 6 walks (or filtered results grid) with real photography */}
        <div className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {plateWalks.map((walk) => (
            <article
              key={walk.id}
              className="group flex flex-col overflow-hidden rounded-lg border border-[#DCD5C7] bg-[#FFFDF8] transition-all duration-200 hover:border-[#12413F]/40 hover:shadow-md"
            >
              <button
                type="button"
                onClick={() => onOpenWalk(walk)}
                className="relative aspect-[4/3] w-full overflow-hidden bg-[#12413F] text-left cursor-pointer"
                aria-label={`View details for ${walk.title}`}
              >
                <SafeImage
                  src={walk.image}
                  alt={walk.imageAlt}
                  fallbackTitle={walk.title}
                  className={`h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.03] ${
                    walk.id === 'chor-bazaar' ? 'object-top' : 'object-center'
                  }`}
                />
              </button>

              <div className="flex flex-1 flex-col justify-between p-6">
                <div>
                  <p className="text-xs font-medium text-[#525B57] tabular-nums">
                    <span>{walk.zone}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{walk.duration}</span>
                    <span className="mx-1.5" aria-hidden="true">·</span>
                    <span>{walk.gallery.length} photos</span>
                  </p>
                  <h3 className="mt-2 font-display text-[1.75rem] leading-tight font-semibold tracking-tight text-[#18201E]">
                    {walk.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525B57]">
                    {walk.summary}
                  </p>
                </div>

                <div className="mt-5 flex items-center justify-between gap-3 border-t border-[#DCD5C7] pt-4">
                  <button
                    type="button"
                    onClick={() => onOpenWalk(walk)}
                    className="inline-flex min-h-9 items-center gap-1.5 text-sm font-medium text-[#12413F] underline underline-offset-4 hover:text-[#0D302E] whitespace-nowrap cursor-pointer"
                  >
                    <span>Route notes</span>
                    <ArrowRight className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
                  </button>
                  <button
                    type="button"
                    onClick={() => onQuickEnquire(walk.title)}
                    className="text-xs font-medium text-[#525B57] transition-colors hover:text-[#12413F] whitespace-nowrap cursor-pointer"
                  >
                    Enquire
                  </button>
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
