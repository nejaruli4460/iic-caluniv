import Hero from "../components/Hero";
import Feature from "../components/Feature"
import MainNav from "../components/MainNav"
import Footer from "../components/Footer"
import Caraousel from "../components/Caraousel"
import TimelineJourney from "../components/TimelineJourney";
export default function Home() {
  return (
    <>
      
      <MainNav />
      {/* Caraousel Section */}
      <Caraousel />
      {/* Hero Section */}
      
      <Hero />

      {/* Timeline Journey of Calcutta University */}
      <TimelineJourney />

      {/* Features Section */}
      <Feature />

      {/* Footer */}
      <Footer />
      
    </>
  );
}
