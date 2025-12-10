import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar = () => {
  const [isOpen, setIsOpen] = useState(false);

  const navStyle = {
    display: 'flex',
    justifyContent: 'space-between',
    alignItems: 'center',
    padding: '1rem 2rem',
    background: '#FFF7E2',
    position: 'sticky',
    top: 0,
    zIndex: 100
  };

  return (
    <nav style={navStyle}>
      <Link to="/" style={{ textDecoration: 'none', color: '#3A643B', fontSize: '1.5rem', fontWeight: 'bold' }}>
        AMRUTAM
      </Link>
      
      {/* Desktop Menu */}
      <ul style={{ display: isOpen ? 'none' : 'flex', gap: '20px', listStyle: 'none' }} className="desktop-menu">
        <li><Link to="/">Home</Link></li>
        <li><Link to="/about">About Us</Link></li>
        <li><Link to="/onboarding">Onboarding</Link></li>
        <li><Link to="/faq">FAQ</Link></li>
        <li><Link to="/testimonials">Testimonials</Link></li>
      </ul>

      <div style={{ display: 'flex', gap: '10px' }}>
        <Link to="/register"><button className="btn-primary">Join Now</button></Link>
        <button className="menu-icon" onClick={() => setIsOpen(!isOpen)} style={{ background: 'none', border: 'none', cursor: 'pointer', display: 'none' }}>
          {isOpen ? <X /> : <Menu />}
        </button>
      </div>
    </nav>
  );
};

export default Navbar;
