import { useCallback, useState } from 'react';
import { ArrowRight, ArrowUp } from 'lucide-react';
import {
  CONTACT,
  GUEST_MOMENTS,
  GUIDE_IMAGE,
  HERO_IMAGE,
  LANDMARK_IMAGE,
  WALK_STEPS,
  type WalkRoute,
} from './data/tours';
import { Header } from './components/Header';
import { SafeImage } from './components/SafeImage';
import { WalksSection } from './components/WalksSection';
import { FoodTrailsSection } from './components/FoodTrailsSection';
import { WalkDetailModal } from './components/WalkDetailModal';
import { FaqSection } from './components/FaqSection';
import { EnquirySection } from './components/EnquirySection';

export default function App() {
  const [selectedWalk, setSelectedWalk] = useState<WalkRoute | null>(null);
  const [preselectedTopics, setPreselectedTopics] = useState<string[]>([]);

  const scrollToEnquire = useCallback((topic?: string) => {
    if (topic) {
      setPreselectedTopics([topic]);
    }
    setSelectedWalk(null);
    const target = document.getElementById('enquire');
    if (target) {
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  }, []);

  const clearPreselected = useCallback(() => {
    setPreselectedTopics([]);
  }, []);

  const quickWhatsappHref = `${CONTACT.whatsappBase}?text=${encodeURIComponent(
    CONTACT.defaultWhatsappText
  )}`;

  return (
    <div id="top" className="min-h-screen bg-[#F8F5EE] text-[#18201E]">
      <Header onEnquireClick={() => scrollToEnquire()} />

      <main>
        {/* Hero: Full-bleed authentic Girgaon lane at dusk */}
        <section className="relative isolate flex min-h-[34rem] items-end overflow-hidden bg-[#0D302E] sm:min-h-[41rem] lg:min-h-[45rem]">
          <SafeImage
            src={HERO_IMAGE.src}
            alt={HERO_IMAGE.alt}
            fallbackTitle="Girgaon Lane at Dusk"
            loading="eager"
            fetchPriority="high"
            className="absolute inset-0 h-full w-full object-cover object-center"
          />
          <div
            aria-hidden="true"
            className="absolute inset-0 bg-gradient-to-t from-[#0D302E]/95 via-[#0D302E]/50 to-[#0D302E]/15"
          />

          <div className="relative z-10 mx-auto flex w-full max-w-[1200px] items-end justify-between gap-8 px-5 pb-14 pt-28 sm:px-8 sm:pb-16">
            <div className="max-w-2xl text-[#F8F5EE]">
              <p className="mb-4 text-xs font-medium tracking-[0.14em] text-[#D99B26]">
                South Mumbai · Guided on Foot
              </p>
              <h1 className="font-display text-[clamp(2.8rem,5.4vw,4.9rem)] font-semibold leading-[1.03] tracking-tight text-balance">
                Walk Mumbai’s lanes, markets and cafés on foot.
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#F8F5EE]/92 sm:text-lg">
                Small, unhurried neighbourhood walks led by a local guide, through the streets
                people live and work in.
              </p>

              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center sm:gap-5">
                <button
                  type="button"
                  onClick={() => scrollToEnquire()}
                  className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md bg-[#D99B26] px-6 py-3 text-sm font-semibold text-[#18201E] transition-colors hover:bg-[#E6AC3D] whitespace-nowrap cursor-pointer"
                >
                  <span>Enquire about a walk</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </button>
                <a
                  href={quickWhatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center text-sm font-medium text-[#F8F5EE] underline decoration-[#F8F5EE]/60 underline-offset-4 transition-colors hover:decoration-[#D99B26] whitespace-nowrap"
                >
                  or WhatsApp {CONTACT.phoneDisplay}
                </a>
              </div>
            </div>

            <p className="hidden text-xs font-medium text-[#F8F5EE]/85 md:block whitespace-nowrap shrink-0">
              {HERO_IMAGE.caption}
            </p>
          </div>
        </section>

        {/* Full-width 4-column key facts bar directly below the hero */}
        <section
          aria-label="Walk overview"
          className="border-b border-[#DCD5C7] bg-[#FFFDF8]"
        >
          <dl className="mx-auto grid max-w-[1200px] grid-cols-2 divide-y divide-[#DCD5C7] px-5 sm:px-8 lg:grid-cols-4 lg:divide-y-0 lg:divide-x">
            <div className="py-6 pr-4 lg:px-6 lg:first:pl-0">
              <dt className="text-xs font-medium text-[#525B57]">Local guiding</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-[#12413F] tabular-nums">
                16 years
              </dd>
            </div>
            <div className="py-6 pl-4 lg:px-6">
              <dt className="text-xs font-medium text-[#525B57]">Neighbourhood routes</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-[#12413F] tabular-nums">
                9 walks
              </dd>
            </div>
            <div className="py-6 pr-4 lg:px-6">
              <dt className="text-xs font-medium text-[#525B57]">Markets &amp; kitchens</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-[#12413F] tabular-nums">
                5 food trails
              </dd>
            </div>
            <div className="py-6 pl-4 lg:px-6 lg:last:pr-0">
              <dt className="text-xs font-medium text-[#525B57]">Meeting area</dt>
              <dd className="mt-1 font-display text-3xl font-semibold text-[#12413F]">
                South Mumbai
              </dd>
            </div>
          </dl>
        </section>

        {/* 9 Place-Led Walks (All Real Photos) */}
        <WalksSection
          onOpenWalk={(walk) => setSelectedWalk(walk)}
          onQuickEnquire={(title) => scrollToEnquire(title)}
        />

        {/* 5 Food Trails (Interactive Split Showcase with Dynamic Real Photos) */}
        <FoodTrailsSection onSelectTrailForEnquiry={(title) => scrollToEnquire(title)} />

        {/* Your Guide & How a walk runs (Coastal Teal anchor band) */}
        <section
          id="guide"
          className="scroll-mt-16 bg-[#0D302E] py-20 text-[#F8F5EE] sm:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-14">
              <div className="lg:col-span-5">
                <figure className="overflow-hidden rounded-lg border border-[#F8F5EE]/15 bg-[#12413F]">
                  <SafeImage
                    src={GUIDE_IMAGE.src}
                    alt={GUIDE_IMAGE.alt}
                    fallbackTitle="Your Local Guide"
                    className="aspect-square w-full object-cover object-center"
                  />
                </figure>
              </div>

              <div className="lg:col-span-7">
                <p className="text-xs font-medium tracking-wide text-[#D99B26]">
                  {GUIDE_IMAGE.caption}
                </p>
                <h2 className="mt-3 font-display text-4xl font-semibold tracking-tight text-[#F8F5EE] sm:text-5xl text-balance">
                  A walk with room to notice.
                </h2>
                <h3 className="mt-5 font-display text-2xl font-medium italic text-[#F8F5EE]/95 sm:text-3xl">
                  Sixteen years on these lanes.
                </h3>
                <p className="mt-4 max-w-xl text-[15px] leading-relaxed text-[#F8F5EE]/85 sm:text-base">
                  The guide brings sixteen years of tour experience to routes through markets, cafés
                  and courtyards. These are working neighbourhoods; a walk makes space to meet them
                  on their own terms—never rushed, never staged.
                </p>

                <div className="mt-8 flex flex-wrap gap-x-8 gap-y-4 border-t border-[#F8F5EE]/20 pt-6 text-sm text-[#F8F5EE]/85">
                  <div>
                    <span className="block text-xs text-[#F8F5EE]/65">Format</span>
                    <span className="font-medium text-[#F8F5EE]">Small, unhurried groups</span>
                  </div>
                  <div>
                    <span className="block text-xs text-[#F8F5EE]/65">Routes</span>
                    <span className="font-medium text-[#F8F5EE]">
                      Girgaon, Fort, Crawford &amp; beyond
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* How a walk runs */}
            <div
              id="how"
              className="mt-20 scroll-mt-20 border-t border-[#F8F5EE]/20 pt-14"
            >
              <div className="flex flex-col gap-3 sm:flex-row sm:items-end sm:justify-between">
                <h3 className="font-display text-3xl font-semibold tracking-tight text-[#F8F5EE] sm:text-4xl">
                  How a walk runs
                </h3>
                <p className="text-sm text-[#F8F5EE]/75">
                  Simple pacing from the first corner to the closing station.
                </p>
              </div>

              <ol className="mt-10 grid gap-8 sm:grid-cols-2 lg:grid-cols-4">
                {WALK_STEPS.map((step) => (
                  <li
                    key={step.number}
                    className="border-t border-[#F8F5EE]/25 pt-5"
                  >
                    <span className="font-display text-3xl font-semibold text-[#D99B26] tabular-nums">
                      {step.number}
                    </span>
                    <h4 className="mt-3 font-display text-2xl font-medium text-[#F8F5EE]">
                      {step.title}
                    </h4>
                    <p className="mt-2 text-sm leading-relaxed text-[#F8F5EE]/80">
                      {step.description}
                    </p>
                  </li>
                ))}
              </ol>
            </div>
          </div>
        </section>

        {/* Guest Experience: Asymmetric gallery with all 3 authentic guest photos */}
        <section
          id="guest-experience"
          className="scroll-mt-16 border-b border-[#DCD5C7] bg-[#F8F5EE] py-20 sm:py-24"
        >
          <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <h2 className="font-display text-4xl font-semibold tracking-tight text-[#18201E] sm:text-5xl text-balance max-w-xl">
                Good company, out in the city.
              </h2>
              <p className="max-w-xs text-sm leading-relaxed text-[#525B57]">
                A few moments from walks and meals shared with guests across South Mumbai.
              </p>
            </div>

            <div className="mt-12 grid gap-6 md:grid-cols-12 md:items-stretch">
              {/* Top-left: Dusk seafront with guests */}
              <figure className="md:col-span-8 flex flex-col overflow-hidden rounded-lg border border-[#DCD5C7] bg-[#FFFDF8]">
                <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#12413F]">
                  <SafeImage
                    src={GUEST_MOMENTS[0].image}
                    alt={GUEST_MOMENTS[0].alt}
                    fallbackTitle={GUEST_MOMENTS[0].place}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4 text-sm">
                  <span className="font-medium text-[#18201E]">{GUEST_MOMENTS[0].place}</span>
                  <span className="text-xs text-[#525B57]">{GUEST_MOMENTS[0].caption}</span>
                </figcaption>
              </figure>

              {/* Top-right: Café selfie */}
              <figure className="md:col-span-4 flex flex-col overflow-hidden rounded-lg border border-[#DCD5C7] bg-[#FFFDF8]">
                <div className="relative aspect-[3/4] w-full flex-1 overflow-hidden bg-[#12413F] md:aspect-auto">
                  <SafeImage
                    src={GUEST_MOMENTS[1].image}
                    alt={GUEST_MOMENTS[1].alt}
                    fallbackTitle={GUEST_MOMENTS[1].place}
                    className="h-full w-full object-cover object-top"
                  />
                </div>
                <figcaption className="px-5 py-4 text-sm">
                  <span className="block font-medium text-[#18201E]">
                    {GUEST_MOMENTS[1].place}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#525B57]">
                    {GUEST_MOMENTS[1].caption}
                  </span>
                </figcaption>
              </figure>

              {/* Bottom-left: Shared restaurant table */}
              <figure className="md:col-span-7 flex flex-col overflow-hidden rounded-lg border border-[#DCD5C7] bg-[#FFFDF8]">
                <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#12413F]">
                  <SafeImage
                    src={GUEST_MOMENTS[2].image}
                    alt={GUEST_MOMENTS[2].alt}
                    fallbackTitle={GUEST_MOMENTS[2].place}
                    className="h-full w-full object-cover object-center"
                  />
                </div>
                <figcaption className="flex flex-wrap items-baseline justify-between gap-2 px-5 py-4 text-sm">
                  <span className="font-medium text-[#18201E]">{GUEST_MOMENTS[2].place}</span>
                  <span className="text-xs text-[#525B57]">{GUEST_MOMENTS[2].caption}</span>
                </figcaption>
              </figure>

              {/* Bottom-right: Real Apollo Bunder / Taj Mahal Palace dusk */}
              <figure className="md:col-span-5 flex flex-col overflow-hidden rounded-lg border border-[#DCD5C7] bg-[#FFFDF8]">
                <div className="relative aspect-[4/3] w-full flex-1 overflow-hidden bg-[#12413F]">
                  <SafeImage
                    src={LANDMARK_IMAGE.src}
                    alt={LANDMARK_IMAGE.alt}
                    fallbackTitle={LANDMARK_IMAGE.caption}
                    className="h-full w-full object-cover object-bottom"
                  />
                </div>
                <figcaption className="px-5 py-4 text-sm">
                  <span className="block font-medium text-[#18201E]">
                    {LANDMARK_IMAGE.caption}
                  </span>
                  <span className="mt-0.5 block text-xs text-[#525B57]">
                    Late afternoon where the heritage district meets the harbour.
                  </span>
                </figcaption>
              </figure>
            </div>
          </div>
        </section>

        {/* Practical FAQ */}
        <FaqSection />

        {/* Enquiry Studio */}
        <EnquirySection
          preselectedTopics={preselectedTopics}
          onClearPreselected={clearPreselected}
        />
      </main>

      {/* Refined 3-column architectural footer */}
      <footer className="border-t border-[#F8F5EE]/15 bg-[#0D302E] px-5 py-14 text-[#F8F5EE] sm:px-8">
        <div className="mx-auto max-w-[1200px]">
          <div className="grid gap-10 border-b border-[#F8F5EE]/15 pb-10 md:grid-cols-12">
            <div className="md:col-span-5">
              <a
                href="#top"
                className="font-display text-3xl font-semibold tracking-tight text-[#F8F5EE]"
              >
                {CONTACT.fullName}
              </a>
              <p className="mt-3 max-w-sm text-sm leading-relaxed text-[#F8F5EE]/75">
                Small, unhurried neighbourhood walks and food trails led on foot. Meeting points are
                agreed directly for each walk in South Mumbai.
              </p>
            </div>

            <nav
              aria-label="Footer navigation"
              className="md:col-span-3 flex flex-col gap-2.5 text-sm"
            >
              <span className="text-xs font-semibold text-[#F8F5EE]/55 mb-1">Explore</span>
              <a href="#walks" className="text-[#F8F5EE]/85 hover:text-[#F8F5EE] transition-colors w-fit">
                Walks
              </a>
              <a
                href="#food-trails"
                className="text-[#F8F5EE]/85 hover:text-[#F8F5EE] transition-colors w-fit"
              >
                Food Trails
              </a>
              <a href="#guide" className="text-[#F8F5EE]/85 hover:text-[#F8F5EE] transition-colors w-fit">
                Your Guide
              </a>
              <a
                href="#guest-experience"
                className="text-[#F8F5EE]/85 hover:text-[#F8F5EE] transition-colors w-fit"
              >
                Guest Stories
              </a>
              <a href="#faq" className="text-[#F8F5EE]/85 hover:text-[#F8F5EE] transition-colors w-fit">
                FAQ
              </a>
            </nav>

            <div className="md:col-span-4 flex flex-col gap-2.5 text-sm">
              <span className="text-xs font-semibold text-[#F8F5EE]/55 mb-1">Direct contact</span>
              <a
                href={`mailto:${CONTACT.email}`}
                className="break-all text-[#F8F5EE]/90 underline decoration-[#F8F5EE]/30 underline-offset-4 hover:text-[#D99B26] hover:decoration-[#D99B26] transition-colors w-fit"
              >
                {CONTACT.email}
              </a>
              <a
                href={CONTACT.phoneHref}
                className="tabular-nums text-[#F8F5EE]/90 hover:text-[#D99B26] transition-colors w-fit"
              >
                WhatsApp: {CONTACT.phoneDisplay}
              </a>
              <a
                href={CONTACT.domain}
                target="_blank"
                rel="noreferrer"
                className="text-[#F8F5EE]/85 underline decoration-[#F8F5EE]/30 underline-offset-4 hover:text-[#D99B26] hover:decoration-[#D99B26] transition-colors w-fit"
              >
                {CONTACT.domainLabel}
              </a>
            </div>
          </div>

          <div className="mt-6 flex flex-col gap-4 text-xs text-[#F8F5EE]/65 sm:flex-row sm:items-center sm:justify-between">
            <p>&copy; {new Date().getFullYear()} {CONTACT.fullName}. All rights reserved.</p>
            <a
              href="#top"
              className="inline-flex items-center gap-1.5 font-medium text-[#F8F5EE]/80 transition-colors hover:text-[#D99B26] w-fit"
            >
              <span>Back to top</span>
              <ArrowUp className="h-3.5 w-3.5" aria-hidden="true" />
            </a>
          </div>
        </div>
      </footer>

      {/* Route Dossier Modal */}
      <WalkDetailModal
        walk={selectedWalk}
        onClose={() => setSelectedWalk(null)}
        onEnquire={(title) => scrollToEnquire(title)}
      />
    </div>
  );
}
