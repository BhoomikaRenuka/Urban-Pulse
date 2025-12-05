import React from 'react';
import { Container } from 'react-bootstrap';

function SimpleApp() {
  return (
    <div className="app-container d-flex flex-column min-vh-100">
      <header className="bg-dark text-white p-3">
        <h1>Urban Pulse</h1>
      </header>
      <main className="flex-grow-1 py-4">
        <Container>
          <h2>Welcome to Urban Pulse</h2>
          <p>This is a simplified version of the app to test if it works.</p>
        </Container>
      </main>
      <footer className="bg-dark text-white p-3 text-center">
        <p>Urban Pulse &copy; 2023</p>
      </footer>
    </div>
  );
}

export default SimpleApp;
