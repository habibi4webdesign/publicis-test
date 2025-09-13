import { ReactNode, Dispatch } from 'react';

// Pokemon API Response Types
export interface PokemonSprites {
  front_default: string;
  other: {
    dream_world: {
      front_default: string;
    };
    'official-artwork': {
      front_default: string;
    };
  };
}

export interface PokemonType {
  slot: number;
  type: {
    name: string;
    url: string;
  };
}

export interface PokemonStat {
  base_stat: number;
  effort: number;
  stat: {
    name: string;
    url: string;
  };
}

export interface PokemonAbility {
  ability: {
    name: string;
    url: string;
  };
  is_hidden: boolean;
  slot: number;
}

export interface Pokemon {
  id: number;
  name: string;
  height: number;
  weight: number;
  base_experience: number;
  sprites: PokemonSprites;
  types: PokemonType[];
  stats: PokemonStat[];
  abilities: PokemonAbility[];
}

export interface PokemonListItem {
  name: string;
  url: string;
}

export interface PokemonSpecies {
  id: number;
  name: string;
  color: {
    name: string;
    url: string;
  };
  flavor_text_entries: Array<{
    flavor_text: string;
    language: {
      name: string;
      url: string;
    };
  }>;
  evolution_chain: {
    url: string;
  };
  gender_rate: number;
}

export interface PokemonTypeInfo {
  id: number;
  name: string;
  pokemon: Array<{
    pokemon: PokemonListItem;
    slot: number;
  }>;
}

export interface PokemonGender {
  id: number;
  name: string;
  pokemon_species_details: Array<{
    pokemon_species: PokemonListItem;
    rate: number;
  }>;
}

// Evolution Chain Types
export interface EvolutionDetail {
  gender: number | null;
  held_item: any | null;
  item: any | null;
  known_move: any | null;
  known_move_type: any | null;
  location: any | null;
  min_affection: number | null;
  min_beauty: number | null;
  min_happiness: number | null;
  min_level: number | null;
  needs_overworld_rain: boolean;
  party_species: any | null;
  party_type: any | null;
  relative_physical_stats: number | null;
  time_of_day: string;
  trade_species: any | null;
  trigger: {
    name: string;
    url: string;
  };
  turn_upside_down: boolean;
}

export interface EvolutionChainLink {
  evolution_details: EvolutionDetail[];
  evolves_to: EvolutionChainLink[];
  is_baby: boolean;
  species: PokemonListItem;
}

export interface EvolutionChain {
  id: number;
  chain: EvolutionChainLink;
}

// Application State Types
export interface PokemonState {
  pokemonsList: Pokemon[];
  allPokemonsList: PokemonListItem[];
  pokemonSelectedId: number | null;
  pokemonData: Pokemon | null;
  isLoading: boolean;
  isLoadMoreInprogress: boolean;
  pokemonsTypes: PokemonTypeInfo[];
  pokemonGenderList: PokemonGender[];
}

// Action Types
export interface PokemonAction {
  type: string;
  payload?: any;
}

// Context Types
export interface PokemonContextType {
  state: PokemonState;
  dispatch: Dispatch<any>;
  getPokemonData: (isReset?: boolean) => Promise<void>;
  getPokemonDetailsListByUrl: (results: PokemonListItem[]) => Promise<Pokemon[]>;
  setAppLoading: (loading: boolean) => void;
}

// Component Props Types
export interface PokemonCardProps {
  data: Pokemon;
  onClick?: () => void;
  className?: string;
}

export interface HeaderProps {
  children: ReactNode;
  className?: string;
}

export interface LoaderProps {
  className?: string;
}

export interface FilterProps {
  className?: string;
}

export interface SearchFilterProps {
  searchValue: string;
  onSearchChange: (value: string) => void;
}

export interface MultiSelectDropdownProps {
  options: Array<{
    label: string;
    value: string;
  }>;
  selectedValues: string[];
  onSelectionChange: (values: string[]) => void;
  placeholder?: string;
  className?: string;
}

export interface ColorfulTagProps {
  type: string;
  className?: string;
}

export interface PropertyCardProps {
  title: string;
  value: string | number;
  unit?: string;
  className?: string;
}

export interface StatCardProps {
  stat: PokemonStat;
  className?: string;
}

export interface DetailsHeaderProps {
  pokemon: Pokemon;
  onBack: () => void;
  className?: string;
}

export interface EvolutionChainCardProps {
  evolutionChain: EvolutionChain;
  className?: string;
}

export interface TooltipProps {
  content: ReactNode;
  children: ReactNode;
  placement?: 'top' | 'bottom' | 'left' | 'right';
  className?: string;
}

// Pokemon Type Color Configuration
export interface PokemonTypeColor {
  color: string;
  hex: string;
}

export interface PokemonTypeColors {
  [key: string]: PokemonTypeColor;
}

// API Response Types
export interface PokemonListResponse {
  count: number;
  next: string | null;
  previous: string | null;
  results: PokemonListItem[];
}

// Form Types
export interface FilterFormData {
  searchTerm: string;
  selectedTypes: string[];
  selectedGenders: string[];
}

// Utility Types
export type PokemonTypeName =
  | 'normal' | 'fighting' | 'flying' | 'poison' | 'ground' | 'rock'
  | 'bug' | 'ghost' | 'steel' | 'fire' | 'water' | 'grass'
  | 'electric' | 'psychic' | 'ice' | 'dragon' | 'dark' | 'fairy';

export type PokemonStatName =
  | 'hp' | 'attack' | 'defense' | 'special-attack' | 'special-defense' | 'speed';
