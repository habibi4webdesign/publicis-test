import React from 'react';
import { Loader } from 'rsuite';
import { LoaderProps } from '../../types';

const AppLoader: React.FC<LoaderProps> = ({ className }) => (
  <div className={className}>
    <Loader size="md" content="Loading..." />
  </div>
);

export default AppLoader;
