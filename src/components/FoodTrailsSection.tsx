import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { FOOD_TRAILS } from '../data/tours';
import { SafeImage } from './SafeImage';

interface FoodTrailsSectionProps {
  onSelectTrailForEnquiry: (trailTitle: string) => void;
}

export function FoodTrailsSection({ onSelectTrailForEnquiry }: FoodTrailsSectionProps) {
  const [activeId, setActiveId] = useState<string>(FOOD_TRAILS[2].id);
  const activeTrail = FOOD_TRAILS.find((trail) => trail.id === activeId) ?? FOOD_TRAILS[0];

  return (
    <section
      id="food-trails"
      className="scroll-mt-16 border-t border-[#DCD5C7] bg-[#EFECE4] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-8 md:grid-cols-12 md:items-end">
          <div className="md:col-span-7">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[#18201E] sm:text-5xl text-balance">
              Food Trails
            </h2>
          </div>
          <p className="md:col-span-5 text-[15px] leading-relaxed text-[#525B57] max-w-md md:justify-self-end">
            Market stalls, home kitchens and the flavours that travel through Mumbai. Select a trail
            below to view its photograph and stops.
          </p>
        </div>

        <div className="mt-12 grid gap-10 lg:grid-cols-12 lg:items-stretch">
          {/* Left: Active trail real photograph + dossier */}
          <div className="lg:col-span-6 flex flex-col overflow-hidden rounded-lg border border-[#DCD5C7] bg-[#FFFDF8]">
            <figure className="relative aspect-[4/3] w-full overflow-hidden bg-[#12413F]">
              <SafeImage
                key={activeTrail.id}
                src={activeTrail.image}
                alt={activeTrail.imageAlt}
                fallbackTitle={activeTrail.title}
                className="h-full w-full object-cover transition-transform duration-500"
              />
              <figcaption className="absolute bottom-0 inset-x-0 bg-gradient-to-t from-black/80 via-black/35 to-transparent px-5 pb-3.5 pt-10 text-xs font-medium text-[#F8F5EE]/95">
                {activeTrail.title} · {activeTrail.neighbourhood}
              </figcaption>
            </figure>

            <div className="flex flex-1 flex-col justify-between p-6 sm:p-8">
              <div>
                <p className="text-xs font-medium text-[#525B57] tabular-nums">
                  <span>Trail {activeTrail.index}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activeTrail.neighbourhood}</span>
                  <span className="mx-2" aria-hidden="true">·</span>
                  <span>{activeTrail.duration}</span>
                </p>

                <h3 className="mt-2 font-display text-2xl font-medium tracking-tight text-[#18201E] sm:text-3xl">
                  {activeTrail.title}
                </h3>

                <p className="mt-3 text-[15px] leading-relaxed text-[#525B57]">
                  {activeTrail.whatToExpect}
                </p>

                <ul className="mt-5 space-y-2 border-t border-[#DCD5C7] pt-5 text-sm text-[#18201E]">
                  {activeTrail.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1 w-1 shrink-0 rounded-full bg-[#12413F]" aria-hidden="true" />
                      <span className="leading-relaxed">{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-7 flex flex-col gap-3 pt-4 border-t border-[#DCD5C7] sm:flex-row sm:items-center sm:justify-between">
                <p className="text-xs leading-relaxed text-[#525B57] max-w-xs">
                  {activeTrail.note}
                </p>
                <button
                  type="button"
                  onClick={() => onSelectTrailForEnquiry(activeTrail.title)}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#12413F] px-5 py-2.5 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#0D302E] whitespace-nowrap shrink-0 cursor-pointer"
                >
                  <span>Enquire about trail</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
              </div>
            </div>
          </div>

          {/* Right: Interactive numbered tasting ledger */}
          <div className="lg:col-span-6 flex flex-col justify-between">
            <div className="divide-y divide-[#DCD5C7] border-y border-[#DCD5C7]">
              {FOOD_TRAILS.map((trail) => {
                const isActive = trail.id === activeTrail.id;
                return (
                  <button
                    key={trail.id}
                    type="button"
                    aria-pressed={isActive}
                    onClick={() => setActiveId(trail.id)}
                    className={`group flex w-full items-start gap-5 px-4 py-6 text-left transition-colors sm:px-5 cursor-pointer ${
                      isActive
                        ? 'bg-[#FFFDF8] text-[#18201E]'
                        : 'bg-transparent text-[#18201E] hover:bg-[#F8F5EE]/70'
                    }`}
                  >
                    <span
                      className={`font-display text-xl tabular-nums shrink-0 pt-0.5 transition-colors ${
                        isActive ? 'text-[#12413F] font-semibold' : 'text-[#525B57]'
                      }`}
                    >
                      {trail.index}.
                    </span>

                    <div className="min-w-0 flex-1">
                      <div className="flex flex-wrap items-baseline justify-between gap-2">
                        <h3 className="font-display text-2xl font-medium tracking-tight text-[#18201E]">
                          {trail.title}
                        </h3>
                        <span className="text-xs font-medium text-[#525B57] tabular-nums whitespace-nowrap">
                          {trail.duration}
                        </span>
                      </div>
                      <p className="mt-1.5 text-sm leading-relaxed text-[#525B57]">
                        {trail.detail}
                      </p>
                      <p className="mt-2 text-xs font-medium text-[#12413F]">
                        {trail.neighbourhood}
                        <span className="mx-1.5 text-[#525B57]" aria-hidden="true">·</span>
                        <span className="text-[#525B57] font-normal">{trail.focus}</span>
                      </p>
                    </div>
                  </button>
                );
              })}
            </div>

            <div className="mt-6 flex flex-wrap items-center justify-between gap-4 px-1 text-sm text-[#525B57]">
              <span>Every trail can be paired with a South Mumbai heritage walk.</span>
              <a
                href="#enquire"
                className="font-medium text-[#12413F] underline underline-offset-4 hover:text-[#0D302E] whitespace-nowrap"
              >
                Ask about a custom pairing
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
