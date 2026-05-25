import { memo } from 'react';
import { type ApiInfo } from '../types/rickandmorty';

interface PaginacaoProps {
  info: ApiInfo;
  pagina: number;
  onMudarPagina: (novaPag: number | ((prev: number) => number)) => void;
}

export const Paginacao = memo(function Paginacao({ info, pagina, onMudarPagina }: PaginacaoProps) {
  return (
    <div className="paginacao">
      <span className="pag-info">Página {pagina} de {info.pages}</span>
      <div className="pag-botoes">
        <button className="btn-pag" disabled={!info.prev} onClick={() => onMudarPagina(p => p - 1)}>← Anterior</button>
        <button className={`btn-pag ${info.next ? 'proximo' : ''}`} disabled={!info.next} onClick={() => onMudarPagina(p => p + 1)}>Próxima →</button>
      </div>
    </div>
  );
});