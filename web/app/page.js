"use client";

import { useState, useEffect } from 'react';

export default function Home() {
  const [syncedData, setSyncedData] = useState(null);

  useEffect(() => {
    const handleMessage = (event) => {
      // In a real app, you might want to validate the origin or event structure
      if (event.data) {
        console.log("Received message from device:", event.data);
        setSyncedData(event.data);
      }
    };

    window.addEventListener('message', handleMessage);

    return () => {
      window.removeEventListener('message', handleMessage);
    };
  }, []);

  const handleSync = () => {
    if (window.ReactNativeWebView) {
      window.ReactNativeWebView.postMessage('SYNC_REQUEST');
    } else {
      console.log('Device sync not available on web');
    }
  };

  return (
    <div className="content-container">
      <header className="content-header">
        <h1 className="content-title">Nourishing Food for Modern Life</h1>
        <p className="content-description">
          BentoVeda helps busy people eat balanced, nourishing food. Inspired by traditional Indian wisdom and made for the modern professional.
        </p>
      </header>

      <section className="features-grid" style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fit, minmax(250px, 1fr))', gap: '2rem', marginTop: '3rem' }}>
        <div className="feature-card" style={{ padding: '2rem', backgroundColor: '#1e293b', borderRadius: '1rem', border: '1px solid #334155' }}>
          <h3 style={{ marginBottom: '1rem', color: '#38bdf8' }}>Traditional Wisdom</h3>
          <p style={{ color: '#94a3b8' }}>Meals thoughtfully designed using time-tested dietary principles and ancient food knowledge.</p>
        </div>
        <div className="feature-card" style={{ padding: '2rem', backgroundColor: '#1e293b', borderRadius: '1rem', border: '1px solid #334155' }}>
          <h3 style={{ marginBottom: '1rem', color: '#38bdf8' }}>Modern Science</h3>
          <p style={{ color: '#94a3b8' }}>Balanced nutrition backed by modern understanding of healthy eating and dietary needs.</p>
        </div>
        <div className="feature-card" style={{ padding: '2rem', backgroundColor: '#1e293b', borderRadius: '1rem', border: '1px solid #334155' }}>
          <h3 style={{ marginBottom: '1rem', color: '#38bdf8' }}>Pure Convenience</h3>
          <p style={{ color: '#94a3b8' }}>Nourishing food made effortless for professionals who value their health and time.</p>
        </div>
      </section>

      <div style={{ marginTop: '3rem', display: 'flex', gap: '1rem', alignItems: 'center', flexWrap: 'wrap' }}>
        <button className="signup-btn">
          Start Your Journey
        </button>

        <button
          onClick={handleSync}
          className="signup-btn"
          style={{
            background: 'transparent',
            border: '1px solid var(--accent-primary)',
            boxShadow: 'none'
          }}
        >
          Sync with Device
        </button>
      </div>

      {syncedData && (
        <div style={{
          marginTop: '2rem',
          padding: '1.5rem',
          backgroundColor: 'rgba(56, 189, 248, 0.1)',
          border: '1px solid var(--accent-primary)',
          borderRadius: '0.75rem',
          color: 'var(--text-primary)'
        }}>
          <h4 style={{ marginBottom: '0.5rem', color: 'var(--accent-primary)' }}>Synced Data Received:</h4>
          <pre style={{ overflowX: 'auto' }}>
            {typeof syncedData === 'object' ? JSON.stringify(syncedData, null, 2) : syncedData}
          </pre>
        </div>
      )}
    </div>
  );
}
