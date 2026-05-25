import { StrictMode } from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import { FavoritosProvider } from './contexts/FavoritosContext';
import { TemaProvider } from './contexts/TemaContext';
import './index.css';

ReactDOM.createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <TemaProvider>
      <FavoritosProvider>
        <App />
      </FavoritosProvider>
    </TemaProvider>
  </StrictMode>
);