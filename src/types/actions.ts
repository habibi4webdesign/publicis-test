import {
 Pokemon, PokemonListItem, PokemonTypeInfo, PokemonGender
} from './index';

// Action Type Constants
export const POKEMON_ACTIONS = {
  SET_POKEMON_LIST: 'ACTIONS.SET_POKEMON_LIST',
  SET_ALL_POKEMON_LIST: 'ACTIONS.SET_ALL_POKEMON_LIST',
  SET_FILTERED_POKEMON_LIST: 'ACTIONS.SET_FILTERED_POKEMON_LIST',
  SET_POKEMON_TYPE: 'ACTIONS.SET_POKEMON_TYPE',
  SET_POKEMON_GENDER_LIST: 'ACTIONS.SET_POKEMON_GENDER_LIST',
  SET_API_CALL_INPROGRESS: 'ACTIONS.SET_API_CALL_INPROGRESS',
  SET_LOAD_MORE_API_CALL_INPROGRESS: 'ACTIONS.SET_LOAD_MORE_API_CALL_INPROGRESS',
  SET_POKEMON_BY_ID: 'ACTIONS.SET_POKEMON_BY_ID',
  RESET_POKEMON_DATA: 'ACTIONS.RESET_POKEMON_DATA',
  SET_POKEMON_ID: 'ACTIONS.SET_POKEMON_ID',
} as const;

// Action Creators Types
export interface SetPokemonListAction {
  type: typeof POKEMON_ACTIONS.SET_POKEMON_LIST;
  payload: Pokemon[];
}

export interface SetAllPokemonListAction {
  type: typeof POKEMON_ACTIONS.SET_ALL_POKEMON_LIST;
  payload: PokemonListItem[];
}

export interface SetFilteredPokemonListAction {
  type: typeof POKEMON_ACTIONS.SET_FILTERED_POKEMON_LIST;
  payload: Pokemon[];
}

export interface SetPokemonTypeAction {
  type: typeof POKEMON_ACTIONS.SET_POKEMON_TYPE;
  payload: PokemonTypeInfo[];
}

export interface SetPokemonGenderListAction {
  type: typeof POKEMON_ACTIONS.SET_POKEMON_GENDER_LIST;
  payload: PokemonGender[];
}

export interface SetApiCallInProgressAction {
  type: typeof POKEMON_ACTIONS.SET_API_CALL_INPROGRESS;
  payload: boolean;
}

export interface SetLoadMoreApiCallInProgressAction {
  type: typeof POKEMON_ACTIONS.SET_LOAD_MORE_API_CALL_INPROGRESS;
  payload: boolean;
}

export interface SetPokemonByIdAction {
  type: typeof POKEMON_ACTIONS.SET_POKEMON_BY_ID;
  payload: Pokemon;
}

export interface ResetPokemonDataAction {
  type: typeof POKEMON_ACTIONS.RESET_POKEMON_DATA;
  payload?: never;
}

export interface SetPokemonIdAction {
  type: typeof POKEMON_ACTIONS.SET_POKEMON_ID;
  payload: number;
}

// Union type for all actions
export type PokemonActionTypes =
  | SetPokemonListAction
  | SetAllPokemonListAction
  | SetFilteredPokemonListAction
  | SetPokemonTypeAction
  | SetPokemonGenderListAction
  | SetApiCallInProgressAction
  | SetLoadMoreApiCallInProgressAction
  | SetPokemonByIdAction
  | ResetPokemonDataAction
  | SetPokemonIdAction;

// Action Creators
export const pokemonActions = {
  setPokemonList: (payload: Pokemon[]): SetPokemonListAction => ({
    type: POKEMON_ACTIONS.SET_POKEMON_LIST,
    payload,
  }),

  setAllPokemonList: (payload: PokemonListItem[]): SetAllPokemonListAction => ({
    type: POKEMON_ACTIONS.SET_ALL_POKEMON_LIST,
    payload,
  }),

  setFilteredPokemonList: (payload: Pokemon[]): SetFilteredPokemonListAction => ({
    type: POKEMON_ACTIONS.SET_FILTERED_POKEMON_LIST,
    payload,
  }),

  setPokemonType: (payload: PokemonTypeInfo[]): SetPokemonTypeAction => ({
    type: POKEMON_ACTIONS.SET_POKEMON_TYPE,
    payload,
  }),

  setPokemonGenderList: (payload: PokemonGender[]): SetPokemonGenderListAction => ({
    type: POKEMON_ACTIONS.SET_POKEMON_GENDER_LIST,
    payload,
  }),

  setApiCallInProgress: (payload: boolean): SetApiCallInProgressAction => ({
    type: POKEMON_ACTIONS.SET_API_CALL_INPROGRESS,
    payload,
  }),

  setLoadMoreApiCallInProgress: (payload: boolean): SetLoadMoreApiCallInProgressAction => ({
    type: POKEMON_ACTIONS.SET_LOAD_MORE_API_CALL_INPROGRESS,
    payload,
  }),

  setPokemonById: (payload: Pokemon): SetPokemonByIdAction => ({
    type: POKEMON_ACTIONS.SET_POKEMON_BY_ID,
    payload,
  }),

  resetPokemonData: (): ResetPokemonDataAction => ({
    type: POKEMON_ACTIONS.RESET_POKEMON_DATA,
  }),

  setPokemonId: (payload: number): SetPokemonIdAction => ({
    type: POKEMON_ACTIONS.SET_POKEMON_ID,
    payload,
  }),
};
