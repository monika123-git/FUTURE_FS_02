import React from 'react';
import ReactDOM from 'react-dom/client';
import { Toaster } from 'react-hot-toast';
import App from './App';
import './index.css';

const root = ReactDOM.createRoot(document.getElementById('root'));
root.render(
  <React.StrictMode>
    <App />
    <Toaster
      position="top-right"
      toastOptions={{
        duration: 3000,
        style: {
          fontFamily: 'DM Sans, sans-serif',
          fontSize: '14px',
          borderRadius: '10px',
          background: 'var(--toast-bg, #1e293b)',
          color: 'var(--toast-color, #f1f5f9)',
          border: '1px solid var(--toast-border, #334155)',
        },
        success: { iconTheme: { primary: '#0ea5e9', secondary: '#f1f5f9' } },
        error: { iconTheme: { primary: '#ef4444', secondary: '#f1f5f9' } },
      }}
    />
  </React.StrictMode>
);
