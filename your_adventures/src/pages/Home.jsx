import Hero from "../components/Hero.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import About from "../components/About.jsx";
import CategoryHighlights from "../components/CategoryHighlights.jsx";
import Experiences from "../components/Experiences.jsx";
import TripStandards from "../components/TripStandards.jsx";
import Transport from "../components/Transport.jsx";
import Corporate from "../components/Corporate.jsx";
import Testimonials from "../components/Testimonials.jsx";
import Contact from "../components/Contact.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <HowItWorks />
      <About />
      <CategoryHighlights />
      <Experiences />
      <TripStandards />
      <Transport />
      <Corporate />
      <Testimonials />
      <Contact />
    </>
  );
}
