import Hero from "../components/Hero";
import Feature from "../components/Feature";
import MainNav from "../components/MainNav";
import Footer from "../components/Footer";
import Caraousel from "../components/Caraousel";
import TimelineJourney from "../components/TimelineJourney";
import { siteConfig } from "@/lib/seo";

export const metadata = {
  title: "Home",
  description:
    "Explore the Institute Innovation Cell at the University of Calcutta. Learn about innovation programs, startup support, events, council activities, and collaborations.",
  alternates: {
    canonical: "/",
  },
};

export default function Home() {
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "EducationalOrganization",
    name: siteConfig.name,
    url: siteConfig.url,
    description: siteConfig.description,
    parentOrganization: {
      "@type": "CollegeOrUniversity",
      name: "University of Calcutta",
    },
    areaServed: "India",
    image: `${siteConfig.url}${siteConfig.ogImage}`,
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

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
