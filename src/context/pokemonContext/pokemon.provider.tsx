import React, {
 useReducer, useEffect, useRef, useMemo
} from 'react';
import { initialState, reducer } from '../../store/reducers/reducer';
import PokemonContext from './pokmon.context';
import { PokemonContextType, Pokemon, PokemonListItem } from '../../types';
import { POKEMON_ACTIONS } from '../../types/actions';
import {
  allPokemonURL,
  initialURL,
} from '../../services/common.service';

interface PokemonProviderProps {
  children: React.ReactNode;
}

export const PokemonProvider: React.FC<PokemonProviderProps> = ({ children }) => {
  const [state, dispatch] = useReducer(reducer, initialState);
  const batchURL = useRef<string | null>(initialURL);

  const setAppLoading = (loading: boolean): void => {
    dispatch({
      type: POKEMON_ACTIONS.SET_API_CALL_INPROGRESS,
      payload: loading,
    });
  };

  const setLoadMoreDataInprogress = (loading: boolean): void => {
    dispatch({
      type: POKEMON_ACTIONS.SET_LOAD_MORE_API_CALL_INPROGRESS,
      payload: loading,
    });
  };

  const getPokemonDetailsListByUrl = async (results: PokemonListItem[]): Promise<Pokemon[]> => {
    const pokemonsDetailsList = await Promise.all(
      results.map(async (pokemon) => {
        const response = await fetch(pokemon.url);
        const res = await response.json();
        return res as Pokemon;
      })
    );
    return pokemonsDetailsList;
  };

  const setPokemonList = (pokemonsList: Pokemon[]): void => {
    dispatch({
      type: POKEMON_ACTIONS.SET_POKEMON_LIST,
      payload: pokemonsList,
    });
  };

  const getPokemonData = async (isReset = false): Promise<void> => {
    if (isReset) {
      batchURL.current = initialURL;
    }
    if (!batchURL.current) return;

    setLoadMoreDataInprogress(true);

    try {
      const resp = await fetch(batchURL.current);
      const { next, results } = await resp.json();

      batchURL.current = next;
      const pokemonsList = await getPokemonDetailsListByUrl(results);
      setPokemonList(pokemonsList);
    } catch (error) {
      console.error('Error fetching Pokemon data:', error);
    } finally {
      setLoadMoreDataInprogress(false);
    }
  };

  const getAllPokemonDataList = async (): Promise<void> => {
    try {
      const resp = await fetch(allPokemonURL);
      const { results } = await resp.json();
      dispatch({
        type: POKEMON_ACTIONS.SET_ALL_POKEMON_LIST,
        payload: results,
      });
    } catch (error) {
      console.error('Error fetching all Pokemon data:', error);
    }
  };

  useEffect(() => {
    const fetchData = async (): Promise<void> => {
      await getPokemonData();
      if (state.isLoading) {
        setAppLoading(false);
      }
    };

    fetchData();
    getAllPokemonDataList();
  }, []); // eslint-disable-line react-hooks/exhaustive-deps

  const contextValue = useMemo<PokemonContextType>(() => ({
    state,
    dispatch,
    getPokemonData,
    getPokemonDetailsListByUrl,
    setAppLoading,
  }), [state]);

  return (
    <PokemonContext.Provider value={contextValue}>
      {children}
    </PokemonContext.Provider>
  );
};
