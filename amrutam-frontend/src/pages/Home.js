import React from 'react';
import { Link } from 'react-router-dom';

const Home = () => (
  <div className="container">
    {/* Hero Section */}
    <div style={{ textAlign: 'center', padding: '4rem 0' }}>
      <h4 style={{ color: '#2E5030' }}>Namaste, Welcome to Amrutam </h4>
      <h1 style={{ fontSize: '3rem' }}>Join Amrutam - Grow Your Practice </h1>
      <p style={{ fontSize: '1.2rem', maxWidth: '700px', margin: '0 auto 2rem' }}>
        Connect with more patients, set your own schedule, and grow your Ayurvedic practice effortlessly.
      </p>
      <div style={{ display: 'flex', gap: '15px', justifyContent: 'center' }}>
        <Link to="/onboarding"><button className="btn-primary">Join Now</button></Link>
      </div>
    </div>

    {/* Stats Bar [cite: 9, 10, 11] */}
    <div style={{ background: '#3A643B', borderRadius: '16px', padding: '2rem', display: 'flex', justifyContent: 'space-around', color: 'white' }}>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ color: 'white', margin: 0 }}>500+</h2>
        <p style={{ color: '#ddd' }}>Average Active Users</p>
      </div>
      <div style={{ textAlign: 'center' }}>
        <h2 style={{ color: 'white', margin: 0 }}>40+</h2>
        <p style={{ color: '#ddd' }}>Daily Consultations</p>
      </div>
    </div>

    {/* Featured In [cite: 14] */}
    <div style={{ marginTop: '4rem', textAlign: 'center', opacity: 0.6 }}>
      <p>Featured In</p>
      <div style={{ display: 'flex', justifyContent: 'center', gap: '2rem', fontWeight: 'bold' }}>
        <span>THE TIMES OF INDIA</span>
        <span>VOGUE</span>
        <span>YOURSTORY</span>
      </div>
    </div>
  </div>
);
export default Home;