import Hero from '../components/sections/Hero';
import Introduction from '../components/sections/Introduction';
import VisionMission from '../components/sections/VisionMission';
import WhyJoin from '../components/sections/WhyJoin';
import Features from '../components/sections/Features';
import Events from '../components/sections/Events';
import Gallery from '../components/sections/Gallery';
import Statistics from '../components/sections/Statistics';
import Testimonials from '../components/sections/Testimonials';
import FAQ from '../components/sections/FAQ';
import Contact from '../components/sections/Contact';
import NoticeBoard from '../components/sections/NoticeBoard';
import QRCodeSection from '../components/sections/QRCodeSection';

export default function Landing() {
  return (
    <div className="landing-page">
      <Hero />
      <NoticeBoard />
      <Introduction />
      <VisionMission />
      <WhyJoin />
      <Features />
      <Events />
      <Gallery />
      <Statistics />
      <Testimonials />
      <FAQ />
      <QRCodeSection />
      <Contact />
    </div>
  );
}
