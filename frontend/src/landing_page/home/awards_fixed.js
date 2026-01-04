import React from 'react';

export default function AwardsFixed() {
  return (
    <section className="awardsec" style={{ marginTop: '3rem', marginBottom: '4rem' }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: '2rem', padding: '2rem' }}>
        <div style={{ flex: '0 0 45%', textAlign: 'center' }}>
          <img src="/images/largestBroker.svg" alt="Awards" style={{ maxWidth: '100%' }} />
        </div>

        <div style={{ flex: '1 1 55%' }}>
          <h1 style={{ marginBottom: '1rem' }}>Largest Broker in India</h1>
          <p style={{ margin: '1.5rem 0', textAlign: 'left' }}>
            Z1 is the largest broker in India with over 10 million registered users
            and more than 5 million active traders.
          </p>

          <div style={{ display: 'flex', gap: '2rem', marginTop: '1rem' }}>
            <ul style={{ margin: 0 }}>
              <li>Futures &amp; Options</li>
              <li>Commodity derivatives</li>
              <li>Currency derivatives</li>
            </ul>

            <ul style={{ margin: 0 }}>
              <li>Stocks and IPOs</li>
              <li>Direct mutual funds</li>
              <li>Bonds and funds</li>
            </ul>
          </div>

          <img src="/images/pressLogos.png" alt="press Logos" style={{ marginTop: '1.5rem', width: '80%' }} />
        </div>
      </div>
    </section>
  );
}
