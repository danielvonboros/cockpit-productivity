import { StrictMode } from 'react';
import { createRoot } from 'react-dom/client';
import '@fontsource-variable/manrope';
// Die Grundstile müssen vor den Bausteinen geladen sein, deshalb steht dieser Import vor App
import './theme/index.css';
import App from './App';
import { ToastProvider } from './components/toast/ToastProvider';
import { getData } from './data/store';
import { applyTheme, resolveTheme } from './theme/themes';

// Das gespeicherte Theme schon vor dem ersten Zeichnen setzen, damit ein neuer Tab nie kurz das Standard-Theme zeigt
applyTheme(resolveTheme(getData().settings.theme, window.matchMedia('(prefers-color-scheme: dark)').matches));

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <ToastProvider>
      <App />
    </ToastProvider>
  </StrictMode>,
);
