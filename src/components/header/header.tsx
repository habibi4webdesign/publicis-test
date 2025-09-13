import React from 'react';
import { HeaderProps } from '../../types';
import './header.scss';

const Header: React.FC<HeaderProps> = ({ children }) => (
  <header className="header">
    {children}
  </header>
);

export default Header;
