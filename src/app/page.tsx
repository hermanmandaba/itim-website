import Navbar        from "@/components/layout/Navbar";
import Footer        from "@/components/layout/Footer";
import HeroSection   from "@/components/sections/HeroSection";
import TechStrip     from "@/components/sections/TechStrip";
import FeaturesSection  from "@/components/sections/FeaturesSection";
import WorkflowSection  from "@/components/sections/WorkflowSection";
import ApercuSection    from "@/components/sections/ApercuSection";
import RolesSection     from "@/components/sections/RolesSection";
import TechStackSection from "@/components/sections/TechStackSection";
import ContactSection   from "@/components/sections/ContactSection";

export default function Home() {
  return (
    <>
      <Navbar />
      <main>
        <HeroSection />
        <TechStrip />
        <FeaturesSection />
        <WorkflowSection />
        <ApercuSection />
        <RolesSection />
        <TechStackSection />
        <ContactSection />
      </main>
      <Footer />
    </>
  );
}
