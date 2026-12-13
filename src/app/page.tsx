import AudienceStrip from "./components/audienceStrip";
import Banner from "./components/banner";
import FeatureGrid from "./components/featureGrid";

import Hero from "./components/hero";
import UxShowcase from "./components/uxShowcase";
import HowItWorks from "./components/working";

export default function Home() {
  return (
    <div>
      <Hero />
      <AudienceStrip />
      <FeatureGrid />
      <UxShowcase/>
      <HowItWorks/>
      <Banner/>
    </div>
  );
}
