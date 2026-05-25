import { memo } from 'react';
import { type Personagem } from '../types/rickandmorty';
import { useFavoritos } from '../contexts/FavoritosContext';
import '../App.css'; // Carrega o CSS


interface CartaoPersonagemProps {
  personagem: Personagem;
  onClick: () => void;
}

const CartaoPersonagem = memo(function CartaoPersonagem({
  personagem,
  onClick
}: CartaoPersonagemProps) {
  const { toggleFavorito, isFavorito } = useFavoritos();
  const favoritado = isFavorito(personagem.id);

  let classeBadge = "badge-unknown";
  if (personagem.status === "Alive") {
    classeBadge = "badge-alive";
  } else if (personagem.status === "Dead") {
    classeBadge = "badge-dead";
  }

  return (
    <div 
      className={`card ${favoritado ? 'card-favorito' : ''}`} 
      onClick={onClick}
      style={{ position: 'relative' }} 
    >
      {}
      <button 
        className="btn-favorito"
        style={{ zIndex: 99, display: 'flex' }} 
        onClick={(e) => {
          e.stopPropagation();
          toggleFavorito(personagem.id);
        }}
      >
        {favoritado ? '❤️' : '🤍'}
      </button>

      <img 
        src={personagem.image} 
        alt={personagem.name} 
        className="card-img" 
      />
      
      <div className="card-body">
        <h2 className="card-nome">{personagem.name}</h2>
        <p className="card-especie">{personagem.species}</p>
        <span className={classeBadge}>{personagem.status}</span>
      </div>
    </div>
  );
});

export default CartaoPersonagem;