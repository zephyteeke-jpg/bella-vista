import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import Stats from "@/components/Stats";
import About from "@/components/About";
import Menu from "@/components/Menu";
import Specials from "@/components/Specials";
import Testimonials from "@/components/Testimonials";
import Reservation from "@/components/Reservation";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";
import BackToTop from "@/components/BackToTop";
import Loader from "@/components/Loader";

export default function Home() {
  return (
    <main className="bg-neutral-950 text-white overflow-x-hidden">
      <Loader />

      <Navbar />

      <Hero />

      <Stats />

      <About />

      <Menu />

      <Specials />

      <Testimonials />

      <Reservation />

      <Contact />

      <Footer />

      <BackToTop />
    </main>
  );
}