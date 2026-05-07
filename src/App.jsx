import LuxuryNavbar from "./components/Navbar";
import LuxuryHero from "./sections/Hero";
import PhilosophySection from "./sections/Philosophy";
import FeaturedTreatments from "./components/FeaturedTreatments";
import ProductShowcase from "./components/ProductShowcase";
import TestimonialsSection from "./sections/TestemonialsSection";
import MembershipSection from "./components/MembershipSection";
import BookingContactSection from "./components/BookingContactSection";

function App() {
  return (
    <div className="bg-[#f5f1eb] min-h-screen">
      <LuxuryNavbar />
      <LuxuryHero />
      <PhilosophySection />
      <FeaturedTreatments />
      <ProductShowcase />
      <TestimonialsSection />
      <MembershipSection />
      <BookingContactSection />
    </div>
  );
}

export default App;
