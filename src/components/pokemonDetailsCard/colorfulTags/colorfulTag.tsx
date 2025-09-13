import React from 'react';
import { getPokcolor } from '../../../constants/pokemon.types';
import { ColorfulTagProps } from '../../../types';
import './colorfulTags.scss';

interface ColorfulTagComponentProps extends ColorfulTagProps {
  text: string;
}

const ColorfulTag: React.FC<ColorfulTagComponentProps> = ({
  text,
  className = '',
  type
}) => (
  <div>
    <div className={className}>
      <span
        style={{
          background: getPokcolor(type),
        }}
        className="colorful-tag"
      >
        {text}
      </span>
    </div>
  </div>
);

export default ColorfulTag;
