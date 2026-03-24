import React from 'react';

function About() {
  return (
    <div className="page">
      <h1>About Page</h1>
      <p>This is the about page of our React website.</p>
      <div className="card">
        <h2>Our Mission</h2>
        <p>To create beautiful, responsive, and unique web experiences using modern technologies.</p>
      </div>
      <div className="card">
        <h2>Technologies Used</h2>
        <p>React, Vite, CSS with advanced styling techniques including glassmorphism and animations.</p>
      </div>
    </div>
  );
}

export default About;
