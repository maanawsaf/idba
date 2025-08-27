import Navigation from "@/components/Navigation";
import Hero from "@/components/Hero";
import WhyIDBA from "@/components/WhyIDBA";
import CourseOutline from "@/components/CourseOutline";
import Benefits from "@/components/Benefits";
import Testimonials from "@/components/Testimonials";
import InstructorAuthority from "@/components/InstructorAuthority";
import Pricing from "@/components/Pricing";
import Footer from "@/components/Footer";
import StickyCTA from "@/components/StickyCTA";

const Index = () => {
  return (
    <div className="min-h-screen bg-background text-foreground font-poppins dark">
      <Navigation />
      <Hero />
      <WhyIDBA />
      <CourseOutline />
      <Benefits />
      <Testimonials />
      <InstructorAuthority />
      <Pricing />
      <Footer />
      <StickyCTA />
    </div>
  );
};

export default Index;
