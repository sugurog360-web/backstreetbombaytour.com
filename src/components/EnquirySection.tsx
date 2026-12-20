import { useState, useEffect, type FormEvent } from 'react';
import { Check, Copy, Mail, MessageSquare } from 'lucide-react';
import { CONTACT, FOOD_TRAILS, WALKS } from '../data/tours';

interface EnquirySectionProps {
  preselectedTopics: string[];
  onClearPreselected: () => void;
}

const ALL_TOPICS = [
  ...WALKS.map((w) => w.title),
  ...FOOD_TRAILS.map((f) => f.title),
];

const TIMING_OPTIONS = ['Early morning', 'Late morning', 'Late afternoon', 'Flexible'];

export function EnquirySection({
  preselectedTopics,
  onClearPreselected,
}: EnquirySectionProps) {
  const [selectedTopics, setSelectedTopics] = useState<string[]>(['CST Precinct']);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [preferredDate, setPreferredDate] = useState('');
  const [timing, setTiming] = useState('Early morning');
  const [groupSize, setGroupSize] = useState('2');
  const [notes, setNotes] = useState('');
  const [error, setError] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [copied, setCopied] = useState(false);
  const [emailCopied, setEmailCopied] = useState(false);

  useEffect(() => {
    if (preselectedTopics.length > 0) {
      setSelectedTopics((prev) => {
        const merged = new Set([...prev, ...preselectedTopics]);
        return Array.from(merged);
      });
      setSubmitted(false);
      onClearPreselected();
    }
  }, [preselectedTopics, onClearPreselected]);

  const toggleTopic = (topic: string) => {
    setSelectedTopics((prev) =>
      prev.includes(topic) ? prev.filter((item) => item !== topic) : [...prev, topic]
    );
  };

  const formattedMessage = () => {
    const routesLine =
      selectedTopics.length > 0 ? selectedTopics.join(', ') : 'Not sure yet — looking for a recommendation';
    const parts = [
      `Hello Backstreet Bombay Tour,`,
      ``,
      `I would like to enquire about a neighbourhood walk:`,
      `Routes of interest: ${routesLine}`,
      `Name: ${name.trim()}`,
      `Email: ${email.trim()}`,
      `Preferred date: ${preferredDate || 'Flexible'}`,
      `Preferred time: ${timing}`,
      `Group size: ${groupSize} ${Number(groupSize) === 1 ? 'guest' : 'guests'}`,
    ];
    if (notes.trim()) {
      parts.push(`Notes: ${notes.trim()}`);
    }
    parts.push(``, `Sent via ${CONTACT.domainLabel}`);
    return parts.join('\n');
  };

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    const trimmedName = name.trim();
    const trimmedEmail = email.trim();

    if (!trimmedName) {
      setError('Please enter your name so the guide knows who is writing.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(trimmedEmail)) {
      setError('Please enter a valid email address for the reply.');
      return;
    }

    setError('');
    setSubmitted(true);
  };

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(formattedMessage());
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT.email);
      setEmailCopied(true);
      setTimeout(() => setEmailCopied(false), 2200);
    } catch {
      setEmailCopied(false);
    }
  };

  const mailtoHref = `mailto:${CONTACT.email}?subject=${encodeURIComponent(
    `Walk enquiry${selectedTopics.length > 0 ? `: ${selectedTopics[0]}` : ''}`
  )}&body=${encodeURIComponent(formattedMessage())}`;

  const whatsappHref = `${CONTACT.whatsappBase}?text=${encodeURIComponent(formattedMessage())}`;
  const quickWhatsappHref = `${CONTACT.whatsappBase}?text=${encodeURIComponent(
    CONTACT.defaultWhatsappText
  )}`;

  return (
    <section
      id="enquire"
      className="scroll-mt-16 bg-[#12413F] py-20 text-[#F8F5EE] sm:py-24"
    >
      <div className="mx-auto max-w-[1200px] px-5 sm:px-8">
        <div className="grid gap-12 lg:grid-cols-12 lg:items-start">
          {/* Left column: editorial invitation & direct lines */}
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl font-semibold tracking-tight text-[#F8F5EE] sm:text-5xl text-balance">
              Tell us when you’d like to walk.
            </h2>
            <p className="mt-4 max-w-md text-[15px] leading-relaxed text-[#F8F5EE]/85">
              Write to ask about a route, a suitable date or what to expect. An enquiry is not a
              booking—meeting points are agreed directly for each walk in South Mumbai.
            </p>

            <div className="mt-9 space-y-5 border-t border-[#F8F5EE]/20 pt-8">
              <div>
                <span className="block text-xs font-medium text-[#F8F5EE]/70">Website</span>
                <a
                  href={CONTACT.domain}
                  target="_blank"
                  rel="noreferrer"
                  className="mt-1 inline-block text-lg font-medium text-[#F8F5EE] underline decoration-[#F8F5EE]/40 underline-offset-4 transition-colors hover:decoration-[#D99B26]"
                >
                  {CONTACT.domainLabel}
                </a>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#F8F5EE]/70">Email</span>
                <div className="mt-1 flex flex-wrap items-center gap-3">
                  <a
                    href={`mailto:${CONTACT.email}`}
                    className="break-all text-lg font-medium text-[#F8F5EE] underline decoration-[#F8F5EE]/40 underline-offset-4 transition-colors hover:decoration-[#D99B26]"
                  >
                    {CONTACT.email}
                  </a>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    aria-label="Copy email address"
                    className="inline-flex min-h-8 items-center gap-1.5 rounded border border-[#F8F5EE]/30 px-2.5 py-1 text-xs font-medium text-[#F8F5EE]/90 transition-colors hover:bg-[#F8F5EE]/10 whitespace-nowrap cursor-pointer"
                  >
                    {emailCopied ? (
                      <>
                        <Check className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copied</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Copy</span>
                      </>
                    )}
                  </button>
                </div>
              </div>

              <div>
                <span className="block text-xs font-medium text-[#F8F5EE]/70">
                  Phone &amp; WhatsApp
                </span>
                <a
                  href={CONTACT.phoneHref}
                  className="mt-1 inline-block text-2xl font-semibold tracking-tight text-[#F8F5EE] tabular-nums underline decoration-[#F8F5EE]/35 underline-offset-4 transition-colors hover:decoration-[#D99B26]"
                >
                  {CONTACT.phoneDisplay}
                </a>
              </div>

              <div className="flex flex-wrap gap-3 pt-2">
                <a
                  href={`mailto:${CONTACT.email}`}
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md border border-[#F8F5EE]/40 px-5 py-2.5 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#F8F5EE]/10 whitespace-nowrap"
                >
                  <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>Email directly</span>
                </a>
                <a
                  href={quickWhatsappHref}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex min-h-11 items-center justify-center gap-2 rounded-md bg-[#D99B26] px-5 py-2.5 text-sm font-semibold text-[#18201E] transition-colors hover:bg-[#E6AC3D] whitespace-nowrap"
                >
                  <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                  <span>WhatsApp us</span>
                </a>
              </div>
            </div>
          </div>

          {/* Right column: interactive enquiry builder */}
          <div className="lg:col-span-7 rounded-lg bg-[#FFFDF8] p-6 text-[#18201E] sm:p-8">
            {submitted ? (
              <div className="space-y-6">
                <div>
                  <div className="inline-flex h-10 w-10 items-center justify-center rounded-md bg-[#12413F] text-[#F8F5EE]">
                    <Check className="h-5 w-5" aria-hidden="true" />
                  </div>
                  <h3 className="mt-4 font-display text-3xl font-medium tracking-tight text-[#18201E]">
                    Your enquiry is ready to send
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#525B57]">
                    Send this note straight to our inbox or WhatsApp to confirm availability and a
                    South Mumbai meeting point.
                  </p>
                </div>

                <pre className="whitespace-pre-wrap rounded-md border border-[#DCD5C7] bg-[#F8F5EE] p-4 font-sans text-sm leading-relaxed text-[#18201E]">
                  {formattedMessage()}
                </pre>

                <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                  <a
                    href={mailtoHref}
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#12413F] px-5 py-3 text-sm font-medium text-[#F8F5EE] transition-colors hover:bg-[#0D302E] whitespace-nowrap"
                  >
                    <Mail className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Open in email</span>
                  </a>
                  <a
                    href={whatsappHref}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex min-h-12 flex-1 items-center justify-center gap-2 rounded-md bg-[#D99B26] px-5 py-3 text-sm font-semibold text-[#18201E] transition-colors hover:bg-[#E6AC3D] whitespace-nowrap"
                  >
                    <MessageSquare className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>Send via WhatsApp</span>
                  </a>
                  <button
                    type="button"
                    onClick={handleCopy}
                    className="inline-flex min-h-12 items-center justify-center gap-2 rounded-md border border-[#DCD5C7] px-5 py-3 text-sm font-medium text-[#18201E] transition-colors hover:bg-[#EFECE4] whitespace-nowrap cursor-pointer"
                  >
                    <Copy className="h-4 w-4 shrink-0" aria-hidden="true" />
                    <span>{copied ? 'Copied' : 'Copy note'}</span>
                  </button>
                </div>

                <button
                  type="button"
                  onClick={() => setSubmitted(false)}
                  className="text-sm font-medium text-[#12413F] underline underline-offset-4 hover:text-[#0D302E] cursor-pointer"
                >
                  Edit details
                </button>
              </div>
            ) : (
              <form onSubmit={handleSubmit} noValidate className="space-y-6">
                <div>
                  <h3 className="font-display text-2xl font-medium tracking-tight text-[#18201E]">
                    Draft a walk enquiry
                  </h3>
                  <p className="mt-1 text-sm text-[#525B57]">
                    Choose one or more routes to prepare your email or WhatsApp message.
                  </p>
                </div>

                <fieldset>
                  <legend className="text-xs font-semibold text-[#18201E] mb-2.5">
                    Routes &amp; food trails of interest
                  </legend>
                  <div className="flex flex-wrap gap-2">
                    {ALL_TOPICS.map((topic) => {
                      const active = selectedTopics.includes(topic);
                      return (
                        <button
                          key={topic}
                          type="button"
                          aria-pressed={active}
                          onClick={() => toggleTopic(topic)}
                          className={`rounded-md border px-3 py-1.5 text-xs font-medium transition-colors whitespace-nowrap cursor-pointer ${
                            active
                              ? 'border-[#12413F] bg-[#12413F] text-[#F8F5EE]'
                              : 'border-[#DCD5C7] bg-[#F8F5EE] text-[#18201E] hover:border-[#12413F]'
                          }`}
                        >
                          {topic}
                        </button>
                      );
                    })}
                  </div>
                </fieldset>

                <div className="grid gap-4 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="enquiry-name"
                      className="block text-xs font-semibold text-[#18201E] mb-1.5"
                    >
                      Your name
                    </label>
                    <input
                      id="enquiry-name"
                      type="text"
                      value={name}
                      onChange={(e) => setName(e.target.value)}
                      placeholder="Full name"
                      className="w-full min-h-11 rounded-md border border-[#DCD5C7] bg-[#F8F5EE] px-3.5 text-sm text-[#18201E] placeholder:text-[#525B57]/70 focus:border-[#12413F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-email"
                      className="block text-xs font-semibold text-[#18201E] mb-1.5"
                    >
                      Email address
                    </label>
                    <input
                      id="enquiry-email"
                      type="email"
                      value={email}
                      onChange={(e) => setEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full min-h-11 rounded-md border border-[#DCD5C7] bg-[#F8F5EE] px-3.5 text-sm text-[#18201E] placeholder:text-[#525B57]/70 focus:border-[#12413F] focus:outline-none"
                    />
                  </div>
                </div>

                <div className="grid gap-4 sm:grid-cols-3">
                  <div>
                    <label
                      htmlFor="enquiry-date"
                      className="block text-xs font-semibold text-[#18201E] mb-1.5"
                    >
                      Preferred date
                    </label>
                    <input
                      id="enquiry-date"
                      type="date"
                      min={new Date().toISOString().split('T')[0]}
                      value={preferredDate}
                      onChange={(e) => setPreferredDate(e.target.value)}
                      className="w-full min-h-11 rounded-md border border-[#DCD5C7] bg-[#F8F5EE] px-3 text-sm text-[#18201E] tabular-nums focus:border-[#12413F] focus:outline-none"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-time"
                      className="block text-xs font-semibold text-[#18201E] mb-1.5"
                    >
                      Preferred time
                    </label>
                    <select
                      id="enquiry-time"
                      value={timing}
                      onChange={(e) => setTiming(e.target.value)}
                      className="w-full min-h-11 rounded-md border border-[#DCD5C7] bg-[#F8F5EE] px-3 text-sm text-[#18201E] focus:border-[#12413F] focus:outline-none"
                    >
                      {TIMING_OPTIONS.map((option) => (
                        <option key={option} value={option}>
                          {option}
                        </option>
                      ))}
                    </select>
                  </div>
                  <div>
                    <label
                      htmlFor="enquiry-guests"
                      className="block text-xs font-semibold text-[#18201E] mb-1.5"
                    >
                      Group size
                    </label>
                    <input
                      id="enquiry-guests"
                      type="number"
                      min={1}
                      max={16}
                      value={groupSize}
                      onChange={(e) => setGroupSize(e.target.value)}
                      className="w-full min-h-11 rounded-md border border-[#DCD5C7] bg-[#F8F5EE] px-3.5 text-sm text-[#18201E] tabular-nums focus:border-[#12413F] focus:outline-none"
                    />
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="enquiry-notes"
                    className="block text-xs font-semibold text-[#18201E] mb-1.5"
                  >
                    Questions or dietary preferences (optional)
                  </label>
                  <textarea
                    id="enquiry-notes"
                    rows={3}
                    value={notes}
                    onChange={(e) => setNotes(e.target.value)}
                    placeholder="Share anything helpful — walking pace, interests, or where you are staying."
                    className="w-full rounded-md border border-[#DCD5C7] bg-[#F8F5EE] px-3.5 py-2.5 text-sm text-[#18201E] placeholder:text-[#525B57]/70 focus:border-[#12413F] focus:outline-none"
                  />
                </div>

                {error && (
                  <p
                    role="alert"
                    className="rounded-md border border-[#A63A2B]/30 bg-[#A63A2B]/8 px-3.5 py-2.5 text-sm font-medium text-[#8B2C1F]"
                  >
                    {error}
                  </p>
                )}

                <button
                  type="submit"
                  className="inline-flex min-h-12 w-full items-center justify-center rounded-md bg-[#12413F] px-6 py-3 text-sm font-semibold text-[#F8F5EE] transition-colors hover:bg-[#0D302E] cursor-pointer"
                >
                  Prepare enquiry message
                </button>
              </form>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
