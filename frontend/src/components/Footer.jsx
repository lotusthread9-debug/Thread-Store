import { getWhatsAppUrl } from "../utils/whatsapp"

const Footer = () => {
    return (
        <footer className="bg-stone-950 px-5 pb-8 pt-14 text-white">
            <div className="mx-auto max-w-7xl">

                {/* Main Footer */}
                <div className="grid gap-10 md:grid-cols-3">

                    {/* Brand */}
                    <div>
                        <h2 className="text-xl font-bold tracking-wide">
                            THREAD STORE
                        </h2>

                        <p className="mt-2 text-[10px] uppercase tracking-[0.2em] text-stone-500">
                            A Unit of Lotus Thread
                        </p>

                        <p className="mt-5 max-w-sm text-sm leading-6 text-stone-400">
                            Manufacturer and supplier of different types of threads and
                            related products, serving businesses across India.
                        </p>
                    </div>

                    {/* Quick Links */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider">
                            Quick Links
                        </h3>

                        <div className="mt-5 flex flex-col gap-3 text-sm text-stone-400">
                            <a
                                href="#home"
                                className="transition hover:text-white"
                            >
                                Home
                            </a>

                            <a
                                href="#categories"
                                className="transition hover:text-white"
                            >
                                Categories
                            </a>

                            <a
                                href="#products"
                                className="transition hover:text-white"
                            >
                                Products
                            </a>

                            <a
                                href="#about"
                                className="transition hover:text-white"
                            >
                                About Us
                            </a>

                            <a
                                href="#reviews"
                                className="transition hover:text-white"
                            >
                                Reviews
                            </a>
                        </div>
                    </div>

                    {/* Contact */}
                    <div>
                        <h3 className="text-sm font-semibold uppercase tracking-wider">
                            Get In Touch
                        </h3>

                        <div className="mt-5 space-y-4 text-sm text-stone-400">

                            {/* Address */}
                            <div>
                                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-stone-500">
                                    Address
                                </p>

                                <p className="leading-6">
                                    90B Madan Mohan Burman Street,
                                    <br />
                                    Kolkata - 700007
                                </p>
                            </div>

                            {/* Contact */}
                            <div>
                                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-stone-500">
                                    Contact
                                </p>

                                <div className="flex flex-col gap-1">
                                    <a
                                        href="tel:7003089421"
                                        className="transition hover:text-white"
                                    >
                                        7003089421
                                    </a>

                                    <a
                                        href="tel:7980571782"
                                        className="transition hover:text-white"
                                    >
                                        7980571782
                                    </a>
                                </div>
                            </div>

                            {/* GSTIN */}
                            <div>
                                <p className="mb-1 text-xs font-semibold uppercase tracking-wider text-stone-500">
                                    GSTIN
                                </p>

                                <p>
                                    19GRCPD3193Q1Z5
                                </p>
                            </div>

                        </div>

                        {/* WhatsApp */}
                        <a
                            href={getWhatsAppUrl(
                                "Hi, I would like to know more about your thread products."
                            )}
                            target="_blank"
                            rel="noopener noreferrer"
                            aria-label="Chat on WhatsApp"
                            className="mt-5 inline-flex h-10 items-center justify-center gap-2 rounded-full bg-green-600 px-5 text-sm font-semibold text-white transition hover:bg-green-700"
                        >
                            <span className="text-lg">💬</span>
                            Chat on WhatsApp
                        </a>
                    </div>

                </div>

                {/* Bottom */}
                <div className="mt-12 border-t border-white/10 pt-6 text-center">
                    <p className="text-xs text-stone-500">
                        © {new Date().getFullYear()} Thread Store. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    )
}

export default Footer