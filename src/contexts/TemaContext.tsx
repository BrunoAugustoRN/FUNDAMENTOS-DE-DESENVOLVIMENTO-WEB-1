import { createContext, useContext, type ReactNode } from 'react';
import { useLocalStorage } from '../hooks/useLocalStorage';

interface TemaContextType {
  tema: 'dark' | 'light';
  toggleTema: () => void;
}

const TemaContext = createContext<TemaContextType | undefined>(undefined);

export function TemaProvider({ children }: { children: ReactNode }) {
  const [tema, setTema] = useLocalStorage<'dark' | 'light'>('rm-tema', 'dark');

  const toggleTema = () => {
    setTema((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  return (
    <TemaContext.Provider value={{ tema, toggleTema }}>
      <div className={`app-container ${tema}`}>
        {children}
      </div>
    </TemaContext.Provider>
  );
}

export function useTema() {
  const context = useContext(TemaContext);
  if (!context) throw new Error('useTema deve ser usado dentro de um TemaProvider');
  return context;
}