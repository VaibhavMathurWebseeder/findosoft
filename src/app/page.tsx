import AudienceStrip from "../app/_Home/audienceStrip"
import Banner from "../app/_Home/banner";
import FeatureGrid from "../app/_Home/featureGrid";

import Hero from "../app/_Home/hero";
import UxShowcase from "../app/_Home/uxShowcase";
import HowItWorks from "../app/_Home/working";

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
