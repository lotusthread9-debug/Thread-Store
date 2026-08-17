import Reveal from "../components/Reveal";
import { getWhatsAppUrl } from "../utils/whatsapp";

const WhatsAppCTA = () => {
  const whatsappUrl = getWhatsAppUrl(
    "Hi, I would like to know more about your thread products."
  );

  return (
    <section
      id="contact"
      className="relative overflow-hidden bg-stone-900 px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8 border-t border-stone-800"
    >
      {/* Background Decorative Accent */}
      <div className="pointer-events-none absolute left-1/2 top-1/2 -translate-x-1/2 -translate-y-1/2 h-96 w-96 rounded-full bg-emerald-500/10 blur-3xl" />

      <Reveal>
        <div className="relative mx-auto max-w-3xl text-center">
          
          {/* Badge */}
          <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
            <span>💬 Let's Connect</span>
          </div>

          {/* Heading */}
          <h2 className="mt-4 text-3xl font-extrabold tracking-tight sm:text-5xl">
            Looking for the right thread?
          </h2>

          {/* Paragraph */}
          <p className="mx-auto mt-4 max-w-xl text-xs sm:text-base text-stone-400 leading-relaxed sm:leading-7">
            Have a question about our products, availability or supply?
            Talk to us directly and we will be happy to help.
          </p>

          {/* WhatsApp CTA Action */}
          <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
            <a
              href={whatsappUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Chat on WhatsApp"
              className="group inline-flex items-center justify-center gap-3 rounded-2xl bg-emerald-600 px-8 py-4 text-sm font-bold text-white shadow-lg shadow-emerald-950/40 transition-all duration-300 hover:bg-emerald-500 hover:shadow-emerald-600/30 hover:-translate-y-0.5 active:scale-[0.98]"
            >
              {/* Original Emoji Badge */}
              <span className="text-xl leading-none transition-transform duration-300 group-hover:scale-110">
                💬
              </span>

              <span>Chat on WhatsApp</span>

              {/* Arrow Icon */}
              <svg
                className="h-4 w-4 transition-transform duration-300 group-hover:translate-x-1"
                fill="none"
                viewBox="0 0 24 24"
                stroke="currentColor"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2.5}
                  d="M14 5l7 7m0 0l-7 7m7-7H3"
                />
              </svg>
            </a>
          </div>

        </div>
      </Reveal>
    </section>
  );
};

export default WhatsAppCTA;