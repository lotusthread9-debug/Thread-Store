import Reveal from "../components/Reveal";

const reasons = [
  {
    id: 1,
    number: "01",
    title: "Good Quality",
    description:
      "We focus on providing reliable thread products with consistent quality.",
  },
  {
    id: 2,
    number: "02",
    title: "Fair Pricing",
    description:
      "Our aim is to offer good-quality products at reasonable and competitive prices.",
  },
  {
    id: 3,
    number: "03",
    title: "Reliable Supply",
    description:
      "We work to maintain consistent supply for wholesalers, retailers and businesses.",
  },
  {
    id: 4,
    number: "04",
    title: "Long-Term Relationships",
    description:
      "We believe in honest service and building lasting relationships with our customers.",
  },
];

const WhyChooseUs = () => {
  return (
    <section className="relative overflow-hidden bg-stone-900 px-4 py-16 text-white sm:px-6 sm:py-24 lg:px-8">
      {/* Background Decorative Glow */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 -bottom-20 h-72 w-72 rounded-full bg-amber-500/10 blur-3xl" />

      <div className="relative mx-auto max-w-7xl">
        {/* Section Header */}
        <Reveal>
          <div className="max-w-2xl">
            <div className="inline-flex items-center gap-2 rounded-full border border-amber-500/30 bg-amber-500/10 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-400">
              Why Choose Us
            </div>

            <h2 className="mt-3 text-2xl font-extrabold tracking-tight sm:text-4xl">
              Built on quality.
              <br />
              <span className="text-amber-400">Driven by trust.</span>
            </h2>

            <p className="mt-4 text-xs leading-relaxed text-stone-400 sm:text-base sm:leading-7">
              We believe that good products, fair pricing and dependable
              service are the foundation of a strong business relationship.
            </p>
          </div>
        </Reveal>

        {/* Reasons Grid */}
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:gap-6">
          {reasons.map((reason) => (
            <Reveal key={reason.id}>
              <div className="group relative flex h-full flex-col justify-between overflow-hidden rounded-2xl sm:rounded-3xl border border-white/10 bg-white/4 p-6 backdrop-blur-md transition-all duration-300 hover:border-amber-500/40  hover:-translate-y-1">

                {/* Header Row: Title & Number Tag */}
                <div className="flex items-start justify-between gap-4">
                  <h3 className="text-lg font-bold tracking-tight text-stone-100 sm:text-xl group-hover:text-amber-300 transition-colors">
                    {reason.title}
                  </h3>

                  <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-xl border border-amber-500/30 bg-amber-500/10 text-xs font-mono font-bold text-amber-400">
                    {reason.number}
                  </span>
                </div>

                {/* Description */}
                <p className="mt-3 text-xs leading-relaxed text-stone-400 sm:text-sm sm:leading-6">
                  {reason.description}
                </p>

                {/* Accent Line on Hover */}
                <div className="mt-5 h-0.5 w-0 bg-linear-to-r from-amber-500 to-amber-300 transition-all duration-300 group-hover:w-full" />
              </div>
            </Reveal>
          ))}
        </div>

      </div>
    </section>
  );
};

export default WhyChooseUs;