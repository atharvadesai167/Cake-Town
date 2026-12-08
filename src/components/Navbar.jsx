import { useState } from "react";
import { MenuIcon } from "lucide-react";
import { RxCross2 } from "react-icons/rx";
import { Link, useLocation } from "react-router-dom";

export default function Navbar() {
    const [mobileMenuIsOpen, setMobileMenuIsOpen] = useState(false);
    const location = useLocation();

    const closeMobileMenu = () => {
        setMobileMenuIsOpen(false);
    };

    const handleSectionClick = (section) => {
        closeMobileMenu();

        if (location.pathname === "/") {
            setTimeout(() => {
                document.getElementById(section)?.scrollIntoView({
                    behavior: "smooth",
                });
            }, 0);
        }
    };

    return (
        <nav className="fixed top-0 left-0 w-full z-50 bg-white/95 backdrop-blur-sm transition-all duration-300">
            <div className="max-w-7xl mx-auto px-3 sm:px-6 lg:px-8">

                <div className="flex justify-between items-center gap-2 sm:gap-6 h-14 sm:h-16 md:h-20">

                    {/* LOGO */}
                    <Link
                        to="/"
                        onClick={closeMobileMenu}
                        className="flex items-center gap-1 shrink-0"
                        aria-label="CakeTown Home"
                    >
                        <img
                            src="/cakelogo.png"
                            alt="CakeTown logo"
                            className="h-9 w-9 sm:h-12 sm:w-12 md:h-16 md:w-16 object-contain"
                        />

                        <span className="whitespace-nowrap">
                            <span className="font-medium text-xl sm:text-2xl md:text-3xl">
                                Cake
                            </span>
                            <span className="text-orange-600 font-bold text-xl sm:text-2xl md:text-3xl">
                                Town
                            </span>
                        </span>
                    </Link>

                    {/* DESKTOP NAVIGATION */}
                    <div className="hidden md:flex ml-auto items-center space-x-5 lg:space-x-8">

                        <Link
                            to="/#Home"
                            onClick={() => handleSectionClick("Home")}
                            className="text-black hover:text-orange-400 text-sm lg:text-base transition"
                        >
                            Home
                        </Link>

                        <Link
                            to="/#About"
                            onClick={() => handleSectionClick("About")}
                            className="text-black hover:text-orange-400 text-sm lg:text-base transition"
                        >
                            About
                        </Link>

                        <Link
                            to="/#Testimonials"
                            onClick={() => handleSectionClick("Testimonials")}
                            className="text-black hover:text-orange-400 text-sm lg:text-base transition"
                        >
                            Testimonials
                        </Link>

                    </div>

                    {/* MOBILE MENU BUTTON */}
                    <button
                        type="button"
                        className="md:hidden shrink-0 p-2 text-gray-700 rounded-md hover:bg-orange-50 focus:outline-none focus:ring-2 focus:ring-orange-400"
                        onClick={() => setMobileMenuIsOpen((prev) => !prev)}
                        aria-label={mobileMenuIsOpen ? "Close navigation menu" : "Open navigation menu"}
                        aria-expanded={mobileMenuIsOpen}
                        aria-controls="mobile-navigation"
                    >
                        {mobileMenuIsOpen ? (
                            <RxCross2 className="h-6 w-6" aria-hidden="true" />
                        ) : (
                            <MenuIcon className="h-6 w-6" aria-hidden="true" />
                        )}
                    </button>

                </div>
            </div>

            {/* MOBILE NAVIGATION */}
            {mobileMenuIsOpen && (
                <div
                    id="mobile-navigation"
                    className="md:hidden bg-white/95 backdrop-blur-lg border-t border-gray-200 shadow-md animate-in slide-in-from-top duration-300"
                >
                    <div className="px-5 py-4 sm:px-6 space-y-4">

                        <Link
                            to="/#Home"
                            onClick={() => handleSectionClick("Home")}
                            className="block py-2 text-black hover:text-orange-500 text-base transition"
                        >
                            Home
                        </Link>

                        <Link
                            to="/#About"
                            onClick={() => handleSectionClick("About")}
                            className="block py-2 text-black hover:text-orange-500 text-base transition"
                        >
                            About
                        </Link>

                        <Link
                            to="/#Testimonials"
                            onClick={() => handleSectionClick("Testimonials")}
                            className="block py-2 text-black hover:text-orange-500 text-base transition"
                        >
                            Testimonials
                        </Link>

                    </div>
                </div>
            )}

        </nav>
    );
}
