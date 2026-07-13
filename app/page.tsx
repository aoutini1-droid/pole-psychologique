import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Services from "./components/Services";
import WhyChooseUs from "./components/WhyChooseUs";
import Team from "./components/Team";
import Gallery from "./components/Gallery";
import Booking from "./components/Booking";
import Testimonials from "./components/Testimonials";
import FAQ from "./components/FAQ";
import Hours from "./components/Hours";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function Home() {
  return (
    <>
      <Navbar />

      <Hero />

      <About />

      <Services />

      <WhyChooseUs />

      <Team />

      <Gallery />

      <section id="booking">
        <Booking />
      </section>

      <Testimonials />

      <FAQ />

      <Hours />

      <Contact />

      <Footer />
    </>
  );
}