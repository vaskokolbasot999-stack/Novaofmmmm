import { Suspense } from "react";
import { Routes, Route } from "react-router-dom";
import Home from "./components/home";
import Contact from "./components/contact";
import VirtualAssistance from "./components/pages/VirtualAssistance";
import CustomerEngagement from "./components/pages/CustomerEngagement";
import TrafficGeneration from "./components/pages/TrafficGeneration";
import SocialMedia from "./components/pages/SocialMedia";
import About from "./components/pages/About";
import Careers from "./components/pages/Careers";
import Blog from "./components/pages/Blog";
import Terms from "./components/pages/Terms";
import Cookies from "./components/pages/Cookies";
import GDPR from "./components/pages/GDPR";
import CEO from "./components/pages/CEO";

function App() {
  return (
    <Suspense fallback={<p>Loading...</p>}>
      <>
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/contact" element={<Contact />} />
          <Route path="/virtual-assistance" element={<VirtualAssistance />} />
          <Route path="/customer-engagement" element={<CustomerEngagement />} />
          <Route path="/traffic-generation" element={<TrafficGeneration />} />
          <Route path="/social-media" element={<SocialMedia />} />
          <Route path="/about" element={<About />} />
          <Route path="/careers" element={<Careers />} />
          <Route path="/blog" element={<Blog />} />
          <Route path="/terms" element={<Terms />} />
          <Route path="/cookies" element={<Cookies />} />
          <Route path="/gdpr" element={<GDPR />} />
          <Route path="/ceo" element={<CEO />} />
        </Routes>
      </>
    </Suspense>
  );
}

export default App;
