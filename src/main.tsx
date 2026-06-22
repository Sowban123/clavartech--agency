import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import { HelmetProvider } from 'react-helmet-async';
import App from './App';
// @ts-ignore: CSS module type declarations are handled by the bundler
import './styles/index.css';
import 'swiper/css';
import 'swiper/css/effect-fade';

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <HelmetProvider>
      <App />
    </HelmetProvider>
  </StrictMode>,
);
