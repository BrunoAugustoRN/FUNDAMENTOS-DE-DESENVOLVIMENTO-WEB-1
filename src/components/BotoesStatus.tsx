import { memo } from 'react';
import { type FiltroStatus } from '../types/rickandmorty';

interface BotoesStatusProps {
  filtroStatus: FiltroStatus;
  abaFavoritos: boolean;
  onMudarStatus: (status: FiltroStatus) => void;
}

export const BotoesStatus = memo(function BotoesStatus({ 
  filtroStatus, 
  abaFavoritos, 
  onMudarStatus 
}: BotoesStatusProps) {

  console.log('⚡ [Render] BotoesStatus renderizado!');

  const opcoes: FiltroStatus[] = ['all', 'alive', 'dead', 'unknown'];
  
  if (abaFavoritos) return null;

  return (
    <div className="filtros">
      {opcoes.map((s) => (
        <button
          key={s}
          className={`btn-filtro ${filtroStatus === s ? 'ativo' : ''}`}
          onClick={() => onMudarStatus(s)}
        >
          {s === 'all' ? 'Todos' : s.charAt(0).toUpperCase() + s.slice(1)}
        </button>
      ))}
    </div>
  );
});