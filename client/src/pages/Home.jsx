import Hero from "../components/Hero.jsx";
import FeaturedJobs from "../components/FeaturedJobs.jsx";
import BrowseCategories from "../components/BrowseCategories.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import CtaSection from "../components/CtaSection.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <FeaturedJobs />
      <BrowseCategories />
      <HowItWorks />
      <CtaSection />
    </>
  );
}