import React from 'react';import{createRoot}from'react-dom/client';import App from './app.jsx';import './style.css';createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => {
    navigator.serviceWorker.register("/sw.js").catch((error) => console.error("PWA service worker:", error));
  });
}
