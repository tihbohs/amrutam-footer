import React from 'react';
const FindDoctors = () => (
  <div className="container">
    <h2>Find a Specialist</h2>
    <div className="grid-4">
      {[1, 2, 3].map(i => (
        <div key={i} className="card">
          <div style={{ height: '100px', background: '#eee', borderRadius: '8px', marginBottom: '1rem' }}></div>
          <h4>Dr. Name {i}</h4>
          <p>Ayurveda Specialist</p>
          <button className="btn-secondary" style={{ width: '100%' }}>Book Now</button>
        </div>
      ))}
    </div>
  </div>
);
export default FindDoctors;