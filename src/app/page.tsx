import PageLoader from "@/components/ui/PageLoader";
import CustomCursor from "@/components/ui/CustomCursor";
import SmoothScrollProvider from "@/components/ui/SmoothScrollProvider";
import Navigation from "@/components/layout/Navigation";
import Footer from "@/components/layout/Footer";
import HeroSection from "@/components/sections/HeroSection";
import BrandStorySection from "@/components/sections/BrandStorySection";
import CategoriesSection from "@/components/sections/CategoriesSection";
import CollectionsSection from "@/components/sections/CollectionsSection";
import ShowcaseSection from "@/components/sections/ShowcaseSection";
import WhyUsSection from "@/components/sections/WhyUsSection";
import TestimonialsSection from "@/components/sections/TestimonialsSection";
import InstagramSection from "@/components/sections/InstagramSection";
import CTASection from "@/components/sections/CTASection";

export default function Home() {
  return (
    <>
      <PageLoader />
      <CustomCursor />
      <SmoothScrollProvider>
        <Navigation />
        <main>
          <HeroSection />
          <BrandStorySection />
          <CategoriesSection />
          <CollectionsSection />
          <ShowcaseSection />
          <WhyUsSection />
          <TestimonialsSection />
          <InstagramSection />
          <CTASection />
        </main>
        <Footer />
      </SmoothScrollProvider>
    </>
  );
}
