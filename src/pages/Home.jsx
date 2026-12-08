
import Navbar from "../components/Navbar";
import Hero from "../components/Hero";
import About from "../components/About";
import Testimonials from "../components/Testimonials";

export default function Home() {
    return (
        <>
            <Navbar />

            <section id="Home" className="mt-2 scroll-mt-20">
                <Hero />
            </section>

            <section id="About" className="scroll-mt-20">
                <About />
            </section>

            <section id="Testimonials" className="scroll-mt-20">
                <Testimonials />
            </section>
        </>
    );
}
