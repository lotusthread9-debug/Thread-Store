import Reveal from "../components/Reveal";

const Hero = () => {
  return (
    <section
      id="home"
      className="relative flex min-h-[90vh] items-center overflow-hidden bg-linear-to-b from-stone-50 via-stone-100/70 to-white px-4 pt-20 pb-12 sm:px-6 lg:px-8"
    >
      {/* Decorative Background Glows */}
      <div className="pointer-events-none absolute -left-20 -top-20 h-72 w-72 rounded-full bg-emerald-100/50 blur-3xl" />
      <div className="pointer-events-none absolute -right-20 top-1/3 h-80 w-80 rounded-full bg-amber-100/40 blur-3xl" />

      <div className="mx-auto grid w-full max-w-7xl items-center gap-10 py-8 md:grid-cols-2 md:py-16 lg:gap-16">
        
        {/* Content Section */}
        <Reveal>
          <div className="relative z-10 text-left">
            
            {/* Pill Badge */}
            <div className="mb-4 inline-flex items-center gap-2 rounded-full border border-amber-200 bg-amber-50/80 px-3.5 py-1.5 backdrop-blur-sm">
              <span className="h-1.5 w-1.5 rounded-full bg-amber-600 animate-pulse" />
              <p className="text-[11px] font-bold uppercase tracking-[0.2em] text-amber-800">
                A Unit of Lotus Thread
              </p>
            </div>

            {/* Main Heading */}
            <h1 className="max-w-xl text-3xl font-extrabold leading-tight tracking-tight text-stone-900 sm:text-5xl lg:text-6xl">
              Quality Threads.
              <br />
              <span className="bg-linear-to-r from-emerald-800 via-emerald-700 to-stone-900 bg-clip-text text-transparent">
                Reliable Supply.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-4 max-w-lg text-sm leading-relaxed text-stone-600 sm:mt-6 sm:text-base lg:text-lg">
              We manufacture and supply different types of threads with a focus
              on quality, fair pricing and reliable service.
            </p>

            {/* CTA Buttons */}
            <div className="mt-6 flex flex-col sm:flex-row items-stretch sm:items-center gap-3.5 sm:mt-8">
              <a
                href="#categories"
                className="flex items-center justify-center rounded-xl bg-stone-900 px-6 py-3.5 text-sm font-semibold text-white shadow-md transition-all hover:bg-stone-800 active:scale-[0.98]"
              >
                Explore Products
              </a>

              <a
                href="#contact"
                className="flex items-center justify-center rounded-xl border border-stone-300 bg-white/90 px-6 py-3.5 text-sm font-semibold text-stone-800 shadow-sm backdrop-blur-sm transition-all hover:bg-stone-50 active:scale-[0.98]"
              >
                Contact Us
              </a>
            </div>
          </div>
        </Reveal>

        {/* Image Section */}
        <Reveal className="w-full">
          <div className="relative mx-auto max-w-md md:max-w-none">
            
            {/* Main Hero Card Container */}
            <div className="relative aspect-4/5 sm:aspect-4/3 md:aspect-4/5 overflow-hidden rounded-2xl sm:rounded-3xl border border-stone-200/80 bg-stone-200 shadow-2xl">
              <img
                src="\src\assets\banner.jpg"
                alt="Colorful threads background"
                className="h-full w-full object-cover transition-transform duration-700 hover:scale-105"
              />
              <div className="absolute inset-0 bg-linear-to-t from-stone-900/40 via-transparent to-transparent" />
            </div>

            {/* Floating Info Badge */}
            <div className="absolute -bottom-4 left-4 right-4 sm:right-auto sm:left-6 sm:-bottom-6 flex items-center gap-3 rounded-2xl border border-stone-100 bg-white/95 p-4 shadow-xl backdrop-blur-md">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-emerald-50 text-emerald-600">
                <svg
                  className="h-5 w-5 fill-current"
                  viewBox="0 0 20 20"
                  xmlns="http://www.w3.org/2000/svg"
                >
                  <path
                    fillRule="evenodd"
                    d="M6.267 3.455a3.066 3.066 0 001.745-.723 3.066 3.066 0 013.976 0 3.066 3.066 0 001.745.723 3.066 3.066 0 012.812 2.812c.051.643.304 1.254.723 1.745a3.066 3.066 0 010 3.976 3.066 3.066 0 00-.723 1.745 3.066 3.066 0 01-2.812 2.812 3.066 3.066 0 00-1.745.723 3.066 3.066 0 01-3.976 0 3.066 3.066 0 00-1.745-.723 3.066 3.066 0 01-2.812-2.812 3.066 3.066 0 00-.723-1.745 3.066 3.066 0 010-3.976 3.066 3.066 0 00.723-1.745 3.066 3.066 0 012.812-2.812zm7.44 5.252a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z"
                    clipRule="evenodd"
                  />
                </svg>
              </div>
              <div>
                <p className="text-[10px] font-bold uppercase tracking-wider text-stone-400">
                  Our Core Value
                </p>
                <p className="text-xs font-bold text-stone-900 sm:text-sm">
                  Quality • Supply • Trust
                </p>
              </div>
            </div>

          </div>
        </Reveal>

      </div>
    </section>
  );
};

export default Hero;