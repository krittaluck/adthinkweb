import Header from "@/components/Header";
import Hero from "@/components/Hero";
import RentalSection from "@/components/RentalSection";
import ProductCategories from "@/components/ProductCategories";
import TrustBadges from "@/components/TrustBadges";
import ProcessSteps from "@/components/ProcessSteps";
import Gallery from "@/components/Gallery";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

const Index = () => {
  return (
    <div className="min-h-screen">
      <Header />
      <main className="pt-20">
        <Hero />
        <RentalSection />
        <ProductCategories />
        <TrustBadges />
        <ProcessSteps />
        <Gallery />
        <Contact />
      </main>
      <Footer />
    </div>
  );
};

export default Index;
