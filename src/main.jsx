import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import App from './App.jsx'

createRoot(document.getElementById('root')).render(
  <StrictMode>
    <App />
  </StrictMode>,
)

// --- TAMBAHKAN KODE INI DI BAWAH ---
if ('serviceWorker' in navigator) {
  window.addEventListener('load', () => {
    navigator.serviceWorker.register('/sw.js')
      .then((reg) => {
        console.log('Service Worker AKTIF! ✅', reg.scope);
      })
      .catch((err) => {
        console.error('Service Worker GAGAL! ❌', err);
      });
  });
}