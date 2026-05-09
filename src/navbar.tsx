import './navbar.css';

const Navbar = () => {
  return (
    <div className='navbar'>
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