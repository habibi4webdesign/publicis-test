import React from 'react';
import { getBackground } from '../../constants/pokemon.types';
import { numberFormation } from '../../services/common.service';
import { PokemonCardProps } from '../../types';
import './pokemonCard.scss';

const PokemonCard: React.FC<PokemonCardProps> = ({
  data,
  onClick,
  className = ''
}) => (
  <div
    className={`${className} card`}
    onClick={onClick}
    role="button"
    style={{
      background: getBackground(data.types),
    }}
    onKeyDown={(e) => {
      if (e.key === 'Enter' || e.key === ' ') {
        onClick?.();
      }
    }}
    tabIndex={0}
  >
    <div className="image-container">
      <img
        src={
          data.sprites.other.dream_world.front_default
          || data.sprites.front_default
          || 'https://via.placeholder.com/150'
        }
        alt={`${data.name} avatar`}
      />
    </div>
    <div className="text-container">
      <strong>
        <b>{data.name}</b>
      </strong>
      <span>{numberFormation(data.id)}</span>
    </div>
  </div>
);

export default PokemonCard;
