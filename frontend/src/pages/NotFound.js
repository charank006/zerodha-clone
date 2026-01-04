import React from 'react';
import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main style={{ padding: 40, textAlign: 'center' }}>
      <h1 style={{ fontSize: 48, marginBottom: 8 }}>404</h1>
      <p style={{ fontSize: 18, marginBottom: 20 }}>Page not found.</p>
      <p>
        <Link to="/" style={{ color: '#0066ff', textDecoration: 'none', fontWeight: 600 }}>
          Go back home
        </Link>
      </p>
    </main>
  );
}
