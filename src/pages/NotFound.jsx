import React from 'react';

function NotFound() {
  return (
    <div className="page">
      <h1>404 - Page Not Found</h1>
      <p>The page you are looking for does not exist.</p>
      <div className="card">
        <h2>What happened?</h2>
        <p>The page you're trying to access might have been moved, deleted, or you entered the wrong URL.</p>
        <button onClick={() => window.history.back()}>Go Back</button>
      </div>
    </div>
  );
}

export default NotFound;
