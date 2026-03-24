import React from 'react';

function Home() {
  return (
    <div className="page">
      <h1>Home Page</h1>
      <p>Welcome to the home page!</p>
      <div className="card">
        <h2>Get Started</h2>
        <p>Explore our features and discover what makes our app unique.</p>
        <button>Learn More</button>
      </div>
      <div className="card">
        <h2>Features</h2>
        <p>Enjoy advanced styling, smooth animations, and a responsive design.</p>
        <button>View Features</button>
      </div>
    </div>
  );
}

export default Home;
