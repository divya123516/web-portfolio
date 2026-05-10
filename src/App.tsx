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
import Message from "./message";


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

      
        <Route path="/category/:type" element={<Categorypage />} />
        <Route path="/player" element={<VideoPlayer />} />
        <Route path="/message-sent" element={<Message />} />

      </Routes>
      
    </Router>
  );
}

export default App;