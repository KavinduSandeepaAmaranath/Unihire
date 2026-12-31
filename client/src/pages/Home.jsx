import Hero from "../components/Hero.jsx";
import StatsSection from "../components/StatsSection.jsx";
import FeaturedJobs from "../components/FeaturedJobs.jsx";
import BrowseCategories from "../components/BrowseCategories.jsx";
import HowItWorks from "../components/HowItWorks.jsx";
import CtaSection from "../components/CtaSection.jsx";

export default function Home() {
  return (
    <>
      <Hero />
      <StatsSection />
      <FeaturedJobs />
      <BrowseCategories />
      <HowItWorks />
      <CtaSection />
    </>
  );
}