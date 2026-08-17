import Reveal from "../components/Reveal";

const About = () => {
  return (
    <section id="about" className="bg-white px-4 py-16 sm:px-6 sm:py-24 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="grid items-center gap-10 md:grid-cols-2 lg:gap-16">

          {/* Manufacturing Image Container */}
          <Reveal>
            <div className="order-2 md:order-1">
              <div className="relative mx-auto max-w-md md:max-w-none">

                {/* Decorative Background Accent */}
                <div className="absolute -inset-2 rounded-3xl bg-amber-100/60 -rotate-1 sm:-rotate-2" />

                {/* Image Frame */}
                <div className="relative aspect-4/5 overflow-hidden rounded-2xl sm:rounded-3xl border border-stone-200/80 bg-stone-100 shadow-xl">
                  <img
                    src= "\src\assets\banner2.jpeg"
                    alt="Thread manufacturing process"
                    className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-linear-to-t from-stone-900/30 via-transparent to-transparent" />
                </div>

              </div>
            </div>
          </Reveal>

          {/* Section Content */}
          <Reveal>
            <div className="order-1 md:order-2">

              {/* Badge */}
              <div className="inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-amber-800">
                About Us
              </div>

              {/* Title */}
              <h2 className="mt-3 text-2xl font-extrabold tracking-tight text-stone-900 sm:text-4xl">
                Quality Threads,
                <br />
                <span className="text-amber-800">Trusted Supply.</span>
              </h2>

              {/* Paragraphs */}
              <div className="mt-5 space-y-3.5 text-xs sm:text-sm leading-relaxed text-stone-600 sm:leading-7">
                <p>
                  We are a manufacturer of different types of threads and
                  related products. We manufacture many types of sewing and
                  other threads with a focus on good quality and reliable
                  supply.
                </p>

                <p>
                  Along with our own manufacturing, we also trade and supply
                  various products to wholesalers, retailers, and businesses.
                </p>

                <p>
                  Our aim is to provide good-quality products at reasonable
                  prices with consistent supply and good service.
                </p>

                <p>
                  We are continuously working to expand our product range and
                  serve customers in different markets across India.
                </p>
              </div>

              {/* Key Highlights / Stats */}
              <div className="mt-8 grid grid-cols-2 gap-3 sm:gap-4">
                <div className="rounded-2xl border border-stone-200/80 bg-stone-50 p-4 sm:p-5 transition-all hover:bg-stone-100/70">
                  <p className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
                    Quality
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs font-medium text-stone-500">
                    Products we stand behind
                  </p>
                </div>

                <div className="rounded-2xl border border-stone-200/80 bg-stone-50 p-4 sm:p-5 transition-all hover:bg-stone-100/70">
                  <p className="text-xl font-bold tracking-tight text-stone-900 sm:text-2xl">
                    Reliable
                  </p>
                  <p className="mt-1 text-[11px] sm:text-xs font-medium text-stone-500">
                    Consistent supply network
                  </p>
                </div>
              </div>

            </div>
          </Reveal>

        </div>
      </div>
    </section>
  );
};

export default About;