import {BrandsShowcase} from "@/components/sections/BrandsShowcase";
import {Capabilities} from "@/components/sections/Capabilities";
import {ConstructionJourney} from "@/components/sections/ConstructionJourney";
import {EditorialIntro} from "@/components/sections/EditorialIntro";
import {EnquirySection} from "@/components/sections/EnquirySection";
import {Hero} from "@/components/sections/Hero";
import {IndustriesNav} from "@/components/sections/IndustriesNav";
import {IntroOverlay} from "@/components/IntroOverlay";
import {MaterialExplorer} from "@/components/sections/MaterialExplorer";
import {ProjectApplications} from "@/components/sections/ProjectApplications";

export default function Home() {
  return (
    <>
      <IntroOverlay />
      <Hero />
      <EditorialIntro />
      <MaterialExplorer />
      <BrandsShowcase />
      <ConstructionJourney />
      <IndustriesNav />
      <Capabilities />
      <ProjectApplications />
      <EnquirySection />
    </>
  );
}
