
import { useState } from "react";
import Navbar from "../components/Navbar";
import { FiFilter, FiX, FiMessageCircle } from "react-icons/fi";

const WHATSAPP_NUMBER = "917888042515";

export default function Gallery() {
    const categories = [
        "All",
        "Birthday",
        "Wedding Anniversary",
        "Event",
    ];

    const [activeCategory, setActiveCategory] = useState("All");
    const [menuOpen, setMenuOpen] = useState(false);
    const [selectedCake, setSelectedCake] = useState(null);

    const cakes = [
        {
            name: "Cake 1",
            image: "/cake1.jpg",
            category: "Birthday",
            description:
                "A beautiful cake made for celebrating special birthdays. Contact us to customise the flavour, size and decoration.",
        },
        {
            name: "Cake 2",
            image: "/cake2.jpg",
            category: "Wedding Anniversary",
            description:
                "A lovely cake for celebrating love and togetherness. Custom designs and flavours are available.",
        },
        {
            name: "Cake 3",
            image: "/cake3.jpg",
            category: "Event",
            description:
                "A special cake for your celebrations and events. Let us customise it to match your occasion.",
        },
        {
            name: "Cake 4",
            image: "/cake4.jpg",
            category: "Birthday",
            description:
                "Make birthdays extra special with a beautiful customised cake made for your celebration.",
        },
        {
            name: "Cake 5",
            image: "/cake5.jpg",
            category: "Wedding Anniversary",
            description:
                "Celebrate your special moments with a personalised anniversary cake made with care.",
        },
    ];

    const filteredCakes =
        activeCategory === "All"
            ? cakes
            : cakes.filter((cake) => cake.category === activeCategory);

    const handleWhatsAppOrder = (cake) => {
        const message = `Hello CakeTown! I am interested in ordering this cake:

Cake: ${cake.name}
Category: ${cake.category}

Please share the available flavours, sizes and pricing.`;

        const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

        window.open(whatsappUrl, "_blank", "noopener,noreferrer");
    };

    return (
        <div className="min-h-screen w-full bg-orange-50 relative overflow-x-hidden">

            <Navbar />

            <main className="w-full pt-24 sm:pt-28 md:pt-32 px-4 sm:px-6 lg:px-8 pb-12 sm:pb-16">

                {/* FILTER BUTTON */}
                <div className="max-w-7xl mx-auto flex justify-start mb-6 sm:mb-8">
                    <button
                        type="button"
                        onClick={() => setMenuOpen(true)}
                        aria-expanded={menuOpen}
                        className="flex items-center gap-2 bg-orange-500 text-white px-4 sm:px-5 py-2.5 rounded-full shadow-md hover:bg-orange-600 transition"
                    >
                        <FiFilter />
                        Categories
                    </button>
                </div>

                {/* TITLE */}
                <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-center text-orange-600">
                    Cake Gallery
                </h1>

                <p className="text-center mt-3 text-sm sm:text-base text-gray-600">
                    Browse through all of our cake creations
                </p>

                {/* CAKE GRID */}
                <div className="max-w-7xl mx-auto grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-5 sm:gap-7 lg:gap-8 mt-8 sm:mt-12">

                    {filteredCakes.map((cake) => (
                        <button
                            key={cake.name}
                            type="button"
                            onClick={() => setSelectedCake(cake)}
                            aria-label={`View details for ${cake.name}`}
                            className="w-full bg-white rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition duration-300 hover:-translate-y-1 sm:hover:-translate-y-2 text-left group focus:outline-none focus:ring-2 focus:ring-orange-500"
                        >
                            <div className="overflow-hidden">
                                <img
                                    src={cake.image}
                                    alt={cake.name}
                                    loading="lazy"
                                    className="w-full h-60 sm:h-64 md:h-72 object-cover group-hover:scale-105 transition duration-500"
                                />
                            </div>

                            <div className="p-4 sm:p-5">
                                <h3 className="text-lg sm:text-xl font-bold text-gray-800">
                                    {cake.name}
                                </h3>

                                <p className="text-sm text-orange-600 mt-1">
                                    {cake.category}
                                </p>

                                <p className="text-sm text-gray-500 mt-3">
                                    Click to view cake details
                                </p>
                            </div>
                        </button>
                    ))}

                </div>

                {filteredCakes.length === 0 && (
                    <p className="text-center text-gray-500 mt-12">
                        No cakes found in this category.
                    </p>
                )}

            </main>

            {/* CAKE DETAILS POPUP */}
            {selectedCake && (
                <div
                    className="fixed inset-0 bg-black/60 z-100 flex items-center justify-center p-3 sm:p-4"
                    onClick={() => setSelectedCake(null)}
                >
                    <div
                        role="dialog"
                        aria-modal="true"
                        aria-labelledby="cake-dialog-title"
                        className="bg-white rounded-2xl sm:rounded-3xl w-full max-w-2xl overflow-hidden shadow-2xl relative max-h-[90vh] overflow-y-auto"
                        onClick={(e) => e.stopPropagation()}
                    >

                        {/* CLOSE BUTTON */}
                        <button
                            type="button"
                            onClick={() => setSelectedCake(null)}
                            className="absolute top-3 right-3 sm:top-4 sm:right-4 z-10 bg-white rounded-full p-2 shadow-md hover:bg-orange-100 transition"
                            aria-label="Close cake details"
                        >
                            <FiX size={22} />
                        </button>

                        {/* CAKE IMAGE */}
                        <img
                            src={selectedCake.image}
                            alt={selectedCake.name}
                            className="w-full h-52 sm:h-72 md:h-96 object-cover"
                        />

                        {/* CAKE INFORMATION */}
                        <div className="p-5 sm:p-6 md:p-8">

                            <p className="text-xs sm:text-sm font-semibold text-orange-600 uppercase tracking-wider">
                                {selectedCake.category}
                            </p>

                            <h2
                                id="cake-dialog-title"
                                className="text-2xl sm:text-3xl font-bold text-[#593522] mt-2"
                            >
                                {selectedCake.name}
                            </h2>

                            <p className="text-sm sm:text-base text-gray-600 leading-relaxed mt-4">
                                {selectedCake.description}
                            </p>

                            {/* WHATSAPP BUTTON */}
                            <button
                                type="button"
                                onClick={() => handleWhatsAppOrder(selectedCake)}
                                className="w-full mt-6 sm:mt-7 bg-green-600 hover:bg-green-700 text-white font-semibold py-3.5 sm:py-4 px-3 rounded-xl flex items-center justify-center gap-3 transition shadow-md text-sm sm:text-base"
                            >
                                <FiMessageCircle size={22} />
                                Order on WhatsApp
                            </button>

                        </div>
                    </div>
                </div>
            )}

            {/* DARK OVERLAY FOR CATEGORY PANEL */}
            {menuOpen && (
                <div
                    className="fixed inset-0 bg-black/40 z-110"
                    onClick={() => setMenuOpen(false)}
                />
            )}

            {/* LEFT SLIDE PANEL */}
            <div
                id="gallery-category-panel"
                className={`
                    fixed top-0 left-0 h-full w-[min(18rem,85vw)] bg-white shadow-xl z-120
                    transform transition-transform duration-300
                    ${menuOpen ? "translate-x-0" : "-translate-x-full"}
                `}
                aria-hidden={!menuOpen}
            >
                <div className="p-5 sm:p-6">

                    <div className="flex items-center justify-between mb-6">
                        <h2 className="text-xl font-bold text-gray-800">
                            Categories
                        </h2>

                        <button
                            type="button"
                            onClick={() => setMenuOpen(false)}
                            aria-label="Close categories"
                            className="p-2 rounded-full hover:bg-orange-100"
                        >
                            <FiX size={20} />
                        </button>
                    </div>

                    <div className="flex flex-col gap-3">
                        {categories.map((cat) => (
                            <button
                                type="button"
                                key={cat}
                                onClick={() => {
                                    setActiveCategory(cat);
                                    setMenuOpen(false);
                                }}
                                className={`
                                    px-4 py-3 rounded-lg text-left transition
                                    ${
                                        activeCategory === cat
                                            ? "bg-orange-500 text-white shadow-md"
                                            : "bg-orange-50 hover:bg-orange-100"
                                    }
                                `}
                            >
                                {cat}
                            </button>
                        ))}
                    </div>

                </div>
            </div>

        </div>
    );
}
