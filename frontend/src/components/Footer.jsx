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
                    </div>

                </div>

                {/* Developer Credit */}

                <div className="mt-15 flex items-center justify-center gap-2.5 text-sm font-bold text-stone-400 sm:gap-5">
                    <span>Developed by</span>

                    <span className="font-bold text-lg tracking-widest text-amber-200">
                        Faizan Salauddin
                    </span>

                    {/* LinkedIn */}
                    <a
                        href="https://www.linkedin.com/in/faizan-salauddin-947768312/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="text-stone-400 transition hover:text-blue-500"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="currentColor"
                            className="h-4 w-4"
                        >
                            <path d="M20.447 20.452h-3.554v-5.569c0-1.328-.027-3.037-1.852-3.037-1.853 0-2.136 1.445-2.136 2.939v5.667H9.351V8.999h3.414v1.561h.046c.477-.9 1.637-1.85 3.37-1.85 3.606 0 4.267 2.373 4.267 5.467v6.275zM5.337 7.433a2.062 2.062 0 1 1 0-4.124 2.062 2.062 0 0 1 0-4.124zM7.119 20.452H3.554V8.999h3.565v11.453zM22.225 0H1.771C.792 0 0 .774 0 1.729v20.542C0 23.227.792 24 1.771 24h20.451C23.2 24 24 23.227 24 22.271V1.729C24 .774 23.2 0 22.225 0z" />
                        </svg>
                    </a>

                    {/* Email */}
                    <a
                        href="mailto:faizansalauddin924@gmail.com"
                        aria-label="Email"
                        className="text-stone-400 transition hover:text-white"
                    >
                        <svg
                            xmlns="http://www.w3.org/2000/svg"
                            viewBox="0 0 24 24"
                            fill="none"
                            stroke="currentColor"
                            strokeWidth="2"
                            strokeLinecap="round"
                            strokeLinejoin="round"
                            className="h-4 w-4"
                        >
                            <rect x="3" y="5" width="18" height="14" rx="2" />
                            <path d="m3 7 9 6 9-6" />
                        </svg>
                    </a>
                </div>
                {/* Bottom */}
                <div className="mt-5 border-t border-white/10 pt-6 text-center">
                    <p className="text-xs text-stone-500">
                        © {new Date().getFullYear()} Thread Store. All rights reserved.
                    </p>
                </div>

            </div>
        </footer>
    )
}

export default Footer