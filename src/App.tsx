import { BrowserRouter as Router, Routes, Route } from "react-router-dom";
import Navbar from './navbar';
import Hero from './hero';
import About from './about';
import Services from './services';
import Process from './process';
import Portfolio from './portfolio';
import Feedback from './feedback';
import Pricing from './pricing';
import Faq from './faq';
import Pay from './pay';
import Contact from './contact';
import Footer from './footer';
import Categorypage from './categorypage'; 
import VideoPlayer from "./videoplayer";


function App() {
  return (
    <Router>
      

      <Routes>

        {/* HOME PAGE */}
        <Route 
          path="/" 
          element={
            <>
              <Navbar />
              <Hero />
              <About />
              <Services />
              <Process />
              <Portfolio />
              <Feedback />
              <Pricing />
              <Faq />
              <Pay />
              <Contact />
              <Footer />
            </>
          } 
        />

        {/* ABOUT PAGE */}
        <Route path="/about" element={<About />} />

        {/* ✅ CATEGORY PAGE (THIS WAS MISSING) */}
        <Route path="/category/:type" element={<Categorypage />} />
        <Route path="/player" element={<VideoPlayer />} />

      </Routes>

      {/* Keep footer outside so it shows everywhere */}
      
    </Router>
  );
}

export default App;