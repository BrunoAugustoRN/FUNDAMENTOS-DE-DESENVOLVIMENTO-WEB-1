import { useState, useMemo, useCallback } from 'react';
import CartaoPersonagem from './components/CartaoPersonagem';
import { BarraBusca } from './components/BarraBusca';
import { BotoesStatus } from './components/BotoesStatus';
import { Paginacao } from './components/Paginacao';
import { useFetch } from './hooks/useFetch';
import { useDebounce } from './hooks/useDebounce';
import { useFavoritos } from './contexts/FavoritosContext';
import { useTema } from './contexts/TemaContext';
import { type RespostaAPI, type Personagem, type FiltroStatus } from './types/rickandmorty';
import './App.css';

function App() {
  const [pagina, setPagina] = useState<number>(1);
  const [busca, setBusca] = useState<string>('');
  const [filtroStatus, setFiltroStatus] = useState<FiltroStatus>('all');
  const [abaFavoritos, setAbaFavoritos] = useState<boolean>(false);

  const { favoritos, totalFavoritos } = useFavoritos();
  const { tema, toggleTema } = useTema();


  const url = useMemo(() => {
    if (abaFavoritos) {
      return favoritos.length > 0 
        ? `https://rickandmortyapi.com/api/character/${JSON.stringify(favoritos)}` 
        : '';
    }
    return `https://rickandmortyapi.com/api/character?page=${pagina}${filtroStatus !== 'all' ? `&status=${filtroStatus}` : ''}`;
  }, [abaFavoritos, favoritos, pagina, filtroStatus]);


  const { dados, loading, erro } = useFetch<RespostaAPI | Personagem | Personagem[]>(url);
  const termoDebounced = useDebounce(busca, 400);

  const handleFiltroChange = useCallback((status: FiltroStatus) => {
    setFiltroStatus(status);
    setPagina(1);
  }, []);

 
  const listaPersonagens = useMemo(() => {
    if (!dados) return [];
    if (Array.isArray(dados)) return dados;
    if ('results' in dados && dados.results) return dados.results;
    if ('id' in dados) return [dados as Personagem];
    return [];
  }, [dados]);

  const personagensFiltrados = useMemo(() => {
    return listaPersonagens.filter((p) => p.name.toLowerCase().includes(termoDebounced.toLowerCase()));
  }, [listaPersonagens, termoDebounced]);

  const possuiPaginacao = !abaFavoritos && dados && 'info' in dados && (dados as RespostaAPI).info;

  return (
    <div className="app">
      <header className="header">
        <div>
          <h1>🧬 Painel de Personagens</h1>
          <p className="subtitulo">Rick and Morty API · ❤️ {totalFavoritos} salvos</p>
        </div>
        <div className="header-botoes">
          <button className="btn-aba-tema" onClick={toggleTema}>{tema === 'dark' ? '☀️ Modo Claro' : '🌙 Modo Escuro'}</button>
          <button className={`btn-aba ${!abaFavoritos ? 'ativo' : ''}`} onClick={() => setAbaFavoritos(false)}>Todos</button>
          <button className={`btn-aba ${abaFavoritos ? 'ativo' : ''}`} onClick={() => setAbaFavoritos(true)}>❤️ Meus Favoritos ({totalFavoritos})</button>
        </div>
      </header>

      <div className="controles">
        <BarraBusca value={busca} onChange={setBusca} />
        <BotoesStatus filtroStatus={filtroStatus} abaFavoritos={abaFavoritos} onMudarStatus={handleFiltroChange} />
      </div>

      {loading && <p className="status loading">⏳ Carregando...</p>}
      {erro && !abaFavoritos && <p className="status erro">❌ {erro}</p>}
      {abaFavoritos && favoritos.length === 0 && <p className="vazio">Você ainda não favoritou nenhum personagem.</p>}

      {!loading && (abaFavoritos || !erro) && (
        <div className="grid">
          {personagensFiltrados.length > 0 ? (
            personagensFiltrados.map((p) => <CartaoPersonagem key={p.id} personagem={p} onClick={() => {}} />)
          ) : (
            favoritos.length > 0 && <p className="vazio">Nenhum personagem corresponde à busca.</p>
          )}
        </div>
      )}

      {possuiPaginacao && !loading && (
        <Paginacao info={(dados as RespostaAPI).info} pagina={pagina} onMudarPagina={setPagina} />
      )}
    </div>
  );
}

export default App;