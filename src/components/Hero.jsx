
import { Link } from "react-router-dom";
import { useState, useEffect } from "react";
import { motion } from "framer-motion";

const titles = [
    "Sweet Memories",
    "Sugar Dreams",
    "Birthday Smiles",
    "Cake Magic",
    "Sweet Moments",
];

const cakes = [
    "/cake1.jpg",
    "/cake2.jpg",
    "/cake3.jpg",
    "/cake4.jpg",
    "/cake5.jpg",
];

export default function Hero() {
    const [mousePosition, setMousePosition] = useState({ x: 0, y: 0 });
    const [hasMouse, setHasMouse] = useState(false);
    const [titleIndex, setTitleIndex] = useState(0);
    const [cakeIndex, setCakeIndex] = useState(0);

    // Rotate cake images and clean up the interval
    useEffect(() => {
        const cakeInterval = setInterval(() => {
            setCakeIndex((prev) => (prev + 1) % cakes.length);
        }, 4000);

        return () => clearInterval(cakeInterval);
    }, []);

    // Enable mouse glow only on devices with a precise pointer
    useEffect(() => {
        const canUseMouse = window.matchMedia(
            "(hover: hover) and (pointer: fine)"
        );

        if (!canUseMouse.matches) return;

        setHasMouse(true);

        const handleMouseMove = (event) => {
            setMousePosition({
                x: event.clientX,
                y: event.clientY,
            });
        };

        window.addEventListener("mousemove", handleMouseMove);

        return () => {
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    // Rotate animated headings
    useEffect(() => {
        const interval = setInterval(() => {
            setTitleIndex((prev) => (prev + 1) % titles.length);
        }, 2500);

        return () => clearInterval(interval);
    }, []);

    return (
        <section
            id="Home"
            className="relative min-h-screen flex items-center overflow-hidden px-4 sm:px-6 lg:px-8 pt-20 pb-12 sm:pt-24 md:py-20"
        >
            {/* Mouse Glow */}
            {hasMouse && (
                <div
                    className="absolute inset-0 pointer-events-none opacity-30"
                    style={{
                        background: `radial-gradient(
                            600px circle at ${mousePosition.x}px ${mousePosition.y}px,
                            rgba(251,146,60,0.35),
                            transparent 80%
                        )`,
                    }}
                />
            )}

            <div className="w-full max-w-7xl mx-auto relative z-10">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8 sm:gap-10 lg:gap-12 items-center">

                    {/* LEFT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: -60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8 }}
                        className="w-full min-w-0 text-center md:text-left"
                    >
                        <h1 className="mt-4 text-4xl sm:text-5xl md:text-6xl lg:text-7xl font-bold text-gray-900 leading-tight">

                            <span className="block">
                                Crafting
                            </span>

                            <span className="relative block text-orange-600 h-16 sm:h-20 md:h-24 lg:h-28 overflow-hidden">

                                {titles.map((title, index) => (
                                    <motion.span
                                        key={title}
                                        className="absolute left-0 top-0 w-full whitespace-nowrap"
                                        initial={{ opacity: 0, y: 50 }}
                                        animate={
                                            titleIndex === index
                                                ? {
                                                    opacity: 1,
                                                    y: 0,
                                                }
                                                : {
                                                    opacity: 0,
                                                    y: -50,
                                                }
                                        }
                                        transition={{
                                            duration: 0.5,
                                        }}
                                    >
                                        {title}
                                    </motion.span>
                                ))}

                            </span>

                        </h1>

                        <p className="mt-4 sm:mt-6 text-base sm:text-lg text-gray-700 max-w-xl mx-auto md:mx-0 leading-relaxed">
                            Every celebration deserves a cake that tells a story.
                            At CakeTown, we transform creativity, passion, and
                            craftsmanship into beautiful cakes that make every
                            special moment unforgettable.
                        </p>

                        {/* GALLERY BUTTON */}
                        <div className="flex justify-center md:justify-start mt-6 sm:mt-8">
                            <Link
                                to="/gallery"
                                className="inline-flex items-center justify-center w-full sm:w-auto px-7 py-3 bg-orange-600 text-white rounded-xl hover:bg-orange-500 transition font-medium text-base shadow-md"
                            >
                                View Gallery
                            </Link>
                        </div>
                    </motion.div>

                    {/* RIGHT SIDE */}
                    <motion.div
                        initial={{ opacity: 0, x: 60 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="w-full flex justify-center items-center min-w-0"
                    >
                        <motion.img
                            key={cakeIndex}
                            src={cakes[cakeIndex]}
                            alt={`CakeTown cake ${cakeIndex + 1}`}
                            className="w-full max-w-sm sm:max-w-md lg:max-w-lg object-contain rounded-2xl"
                            initial={{ opacity: 0, x: 100 }}
                            animate={{
                                opacity: 1,
                                x: 0,
                                y: [0, -15, 0],
                            }}
                            transition={{
                                duration: 0.8,
                                y: {
                                    duration: 4,
                                    repeat: Infinity,
                                    ease: "easeInOut",
                                },
                            }}
                        />
                    </motion.div>

                </div>
            </div>
        </section>
    );
}
