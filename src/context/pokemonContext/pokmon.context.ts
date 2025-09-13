import { createContext } from 'react';
import { PokemonContextType } from '../../types';
import { initialState } from '../../store/reducers/reducer';

const PokemonContext = createContext<PokemonContextType>({
  state: initialState,
  dispatch: () => {},
  getPokemonData: async () => {},
  getPokemonDetailsListByUrl: async () => [],
  setAppLoading: () => {},
});

export default PokemonContext;
