import Preloader from "@/components/Preloader";
import ScrollProgressBar from "@/components/ScrollProgressBar";
import Hero from "@/components/Hero";
import SectionDivider from "@/components/SectionDivider";
import Countdown from "@/components/Countdown";
import OurStory from "@/components/OurStory";
import Events from "@/components/Events";
import Gallery from "@/components/Gallery";
import Venue from "@/components/Venue";
import RSVP from "@/components/RSVP";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <main>
      <Preloader />
      <ScrollProgressBar />
      <Hero />
      <Countdown />
      <SectionDivider variant="gold-on-light" />
      <OurStory />
      <SectionDivider variant="gold-on-dark" />
      <Events />
      <SectionDivider variant="gold-on-light" />
      <Gallery />
      <Venue />
      <SectionDivider variant="gold-on-light" />
      <RSVP />
      <SectionDivider variant="gold-on-dark" />
      <Footer />
    </main>
  );
}
