import React from 'react';

const Contact = () => (
  <div className="container" style={{ maxWidth: '600px' }}>
    <h2>Let's Connect</h2>
    <p style={{ textAlign: 'center' }}>Reach out for any questions or personalized advice. [cite: 101]</p>
    <form className="card">
      <label>Your Name [cite: 111]</label>
      <input type="text" placeholder="Vikas Kumar" />
      
      <label>Your Email [cite: 113]</label>
      <input type="email" placeholder="vikas@gmail.com" />
      
      <label>Message (Optional) [cite: 115]</label>
      <textarea rows="4" placeholder="I want to join..."></textarea>
      
      <button className="btn-primary" style={{ width: '100%' }}>Send Message </button>
    </form>
  </div>
);
export default Contact;