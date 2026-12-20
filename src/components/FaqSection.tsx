import { useState } from 'react';
import { ChevronDown } from 'lucide-react';

interface FaqItem {
  id: string;
  question: string;
  answer: string;
}

const FAQ_ITEMS: FaqItem[] = [
  {
    id: 'booking',
    question: 'Is sending an enquiry the same as a confirmed booking?',
    answer:
      'No. Sending an email, WhatsApp note or drafted message starts a conversation about your preferred route and date. Once we confirm availability and a South Mumbai meeting corner, you can decide whether to go ahead.',
  },
  {
    id: 'group-size',
    question: 'Are the walks private or small-group?',
    answer:
      'Walks are kept intentionally small and unhurried so lanes, cafés and market stalls can be experienced comfortably without crowding. Solo travellers, couples and private small groups are all welcome—just mention your party size when you enquire.',
  },
  {
    id: 'food-dietary',
    question: 'Can dietary preferences be accommodated on food trails?',
    answer:
      'Yes. Mention vegetarian, vegan, spice sensitivity or any food allergies in your enquiry note and the route stops and home-cooking session can be planned accordingly.',
  },
  {
    id: 'what-to-wear',
    question: 'What should we wear and bring on a neighbourhood walk?',
    answer:
      'Comfortable closed walking shoes, light breathable clothing and a bottle of water suit almost every route. If your walk includes a market lane or temple courtyard, modest casual layers make moving between stops easy.',
  },
  {
    id: 'weather',
    question: 'What happens if it rains or feels unusually warm?',
    answer:
      'Early morning and late afternoon departures keep walking comfortable during warmer months. During the monsoon, shaded colonnades, market halls and café stops allow routes to adapt—or move to another convenient time slot agreed directly.',
  },
];

export function FaqSection() {
  const [openId, setOpenId] = useState<string>(FAQ_ITEMS[0].id);

  return (
    <section
      id="faq"
      className="scroll-mt-16 bg-[#EFECE4] py-20 sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-start">
          <div className="lg:col-span-4">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[#18201E] sm:text-5xl text-balance">
              Before you walk
            </h2>
            <p className="mt-3 text-[15px] leading-relaxed text-[#525B57] max-w-sm">
              Practical answers on pacing, dietary preferences, meeting corners and how enquiries
              work.
            </p>
          </div>

          <div className="lg:col-span-8 divide-y divide-[#DCD5C7] border-y border-[#DCD5C7]">
            {FAQ_ITEMS.map((item) => {
              const isOpen = openId === item.id;
              return (
                <div key={item.id}>
                  <button
                    type="button"
                    aria-expanded={isOpen}
                    aria-controls={`faq-panel-${item.id}`}
                    onClick={() => setOpenId(isOpen ? '' : item.id)}
                    className="flex w-full items-center justify-between gap-6 py-5 text-left transition-colors hover:text-[#12413F] cursor-pointer"
                  >
                    <span className="font-display text-2xl font-medium tracking-tight text-[#18201E]">
                      {item.question}
                    </span>
                    <ChevronDown
                      className={`h-5 w-5 shrink-0 text-[#12413F] transition-transform duration-200 ${
                        isOpen ? 'rotate-180' : ''
                      }`}
                      aria-hidden="true"
                    />
                  </button>
                  {isOpen && (
                    <div
                      id={`faq-panel-${item.id}`}
                      className="pb-6 pr-10 text-[15px] leading-relaxed text-[#525B57]"
                    >
                      {item.answer}
                    </div>
                  )}
                </div>
              );
            })}
          </div>
        </div>
      </div>
    </section>
  );
}
