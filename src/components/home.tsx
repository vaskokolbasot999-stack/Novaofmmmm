import { useNavigate } from "react-router-dom";
import Header from "./landing/Header";
import Hero from "./landing/Hero";
import BundlesSection from "./landing/BundlesSection";
import TeamShowcase from "./landing/TeamShowcase";
import HowItWorks from "./landing/HowItWorks";
import WorkerOrigins from "./landing/WorkerOrigins";
import ServicesSection from "./landing/ServicesSection";
import FAQSection from "./landing/FAQSection";
import ContactForm from "./landing/ContactForm";
import Footer from "./landing/Footer";

function Home() {
  const navigate = useNavigate();

  const goToContact = () => {
    navigate("/contact");
  };

  const scrollToBundles = () => {
    const element = document.getElementById("bundles");
    if (element) {
      element.scrollIntoView({ behavior: "smooth" });
    }
  };

  return (
    <div className="w-full min-h-screen bg-slate-950">
      <Header onGetStarted={goToContact} />
      
      <main>
        <Hero 
          onGetStarted={goToContact} 
          onViewBundles={scrollToBundles}
        />
        
        <BundlesSection />
        
        <HowItWorks />
        
        <ServicesSection />
        
        <WorkerOrigins />
        
        <FAQSection />
        
        <ContactForm />
      </main>
      
      <Footer />
    </div>
  );
}

export default Home;
