import React from 'react';
import { Link } from 'react-router-dom';
 // optional for background styling

const LandingPage = () => {
  return (
    <div
      style={{
        textAlign: 'center',
        padding: '50px',
        height: '100vh',
        backgroundImage: 'url("https://static.vecteezy.com/vite/assets/photo-masthead-375-BoK_p8LG.webp")'
,
        backgroundSize: 'cover',
        color: 'white'
      }}
    >
      <h1>Plant Paradise</h1>
      <p>We provide amazing houseplants to brighten your home.</p>
      <Link to="/products">
        <button style={{ padding: '10px 20px', marginTop: '20px' }}>Get Started</button>
      </Link>
    </div>
  );
};

export default LandingPage;
