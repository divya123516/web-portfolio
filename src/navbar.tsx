import './navbar.css';
import AOS from "aos";
import "aos/dist/aos.css";
import { useEffect } from "react";

const Navbar = () => {

   useEffect(() => {
    AOS.init({
      duration: 1200,
      easing: "ease-out-cubic",
      once: true,
    });
  }, []);
  
  return (
    <div className='navbar' data-aos="fade-bottom">
      <div className='nav-items'>
        <h1>I PLUS PORTFOLIO</h1>

        <div className='links-container'>
          <a href='#about'>About</a>
          <a href='#services'>Services</a>
          <a href='#process'>Process</a>
          <a href='#portfolio'>Portfolio</a>
          <a href='#feedback'>Reviews</a>
          <a href='#pricing'>Pricing</a>
          <a href='#faq'>Faq</a>
        </div>
         
         {/* Right Anchor */}
      

      </div>

    </div>
  );
};

export default Navbar;