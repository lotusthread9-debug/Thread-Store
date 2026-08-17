const WhatsAppButton = () => {
  const whatsappNumber = import.meta.env.VITE_WHATSAPP_NUMBER;

  const message = encodeURIComponent(
    "Hi, I would like to know more about your thread products."
  );

  const whatsappUrl = `https://wa.me/${whatsappNumber}?text=${message}`;

  return (
    <div className="fixed bottom-5 right-5 z-50 flex items-center gap-2 group">
      {/* Hover Tooltip Badge */}
      <span className="hidden sm:inline-block rounded-xl border border-stone-200 bg-stone-900 px-3 py-1.5 text-xs font-semibold text-white shadow-md opacity-0 transition-opacity duration-300 group-hover:opacity-100 pointer-events-none">
        Chat with us
      </span>

      {/* Floating Action Button */}
      <a
        href={whatsappUrl}
        target="_blank"
        rel="noopener noreferrer"
        aria-label="Chat with us on WhatsApp"
        className="relative flex h-14 w-14 items-center justify-center rounded-full bg-emerald-600 text-2xl text-white shadow-xl shadow-emerald-950/20 transition-all duration-300 hover:scale-110 hover:bg-emerald-500 active:scale-95"
      >
        {/* Pulsing Ripple Effect */}
        <span className="absolute inset-0 -z-10 animate-ping rounded-full bg-emerald-500 opacity-40 duration-1000" />

        {/* Original Emoji */}
        <span className="leading-none transition-transform duration-300 group-hover:rotate-12">
          💬
        </span>
      </a>
    </div>
  );
};

export default WhatsAppButton;