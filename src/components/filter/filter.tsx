
import React, { useContext, useEffect, useState } from 'react';
import { Col, Row } from 'rsuite';
import {
 debounceTime, distinctUntilChanged, map, of
} from 'rxjs';
import { baseURL, SEARCH_SLICED } from '../../constants/apiUrls';
import { getCamleCaseString } from '../../constants/pokemon.types';
import PokemonContext from '../../context/pokemonContext/pokmon.context';
import {
 getAllParallelCall, getPokemonGenders, getPokemonTypes, removeDuplicateBy
} from '../../services/common.service';
import "./filter.scss";
import AppMultiSelectDropDown from './multiSelectdropDown/multiSelectdropDown';
import SearchFilter from './search/search.filter';

interface AppFilterProps {
  isFilterEnable: (value: boolean) => void;
}

const AppFilter: React.FC<AppFilterProps> = ({ ...props }) => {
    const {
 state, getPokemonData, dispatch, setAppLoading, getPokemonDetailsListByUrl
} = useContext(PokemonContext);
    const { allPokemonsList, pokemonsTypes, pokemonGenderList } = state;

    const [isOpenTypeFilter, setIsOpenTypeFilter] = useState(false);
    const [isOpenGendreFilter, setIsOpenGenderFilter] = useState(false);

    let data$ = of([] as any[]);

    const onOpenTypeHandler = () => {
        setIsOpenTypeFilter(true);
    }
    const onCloseTypeHandler = () => {
        setIsOpenTypeFilter(false);
    }

    const onOpenGenderHandler = () => {
        setIsOpenGenderFilter(true);
    }
    const onCloseGenderHandler = () => {
        setIsOpenGenderFilter(false);
    }

    const onCleanTypeHandler = (event: any) => {
        if (event) {
            props.isFilterEnable(false);
        }
    }


    const filterPokemonData = (data: any) => {
        dispatch({
            type: "ACTIONS.SET_FILTERED_POKEMON_LIST",
            payload: data
        });
    }

    const onSearchChangeHandler = (value: any, event: any) => {
        event.preventDefault();
        const trimmedValue = value.trim();
        setAppLoading(true);
        if (trimmedValue.length) {
            props.isFilterEnable(true);
            data$ = of(allPokemonsList).pipe(
                debounceTime(4000),
                distinctUntilChanged(),
                map((pokmons) => pokmons.filter((item) => 
                    item.name.toLowerCase().indexOf(trimmedValue.toLowerCase()) > -1
                ))
            );
        } else {
            filterPokemonData([]);
            getPokemonData(true);
            props.isFilterEnable(false);
        }

        data$.subscribe((pokemanList) => {
            let filteredList = pokemanList;
            if (filteredList.length > SEARCH_SLICED) {
                filteredList = filteredList.slice(0, SEARCH_SLICED);
            }
            getPokemonDetailsListByUrl(filteredList).then((res) => { filterPokemonData(res); });
        });
        setAppLoading(false);
    }

    const onTypeChangeHandler = (value: any, event: any) => {
        event.preventDefault();
        if (value.length) {
            props.isFilterEnable(true);
            getAllParallelCall(value).then((pokemonList) => {
                let processedList = pokemonList.map((res) => res.pokemon);
                processedList = processedList.flat().map((res) => res.pokemon);
                processedList = removeDuplicateBy(processedList, 'name');
                if (processedList.length > SEARCH_SLICED) {
                    processedList = processedList.slice(-SEARCH_SLICED);
                }
                getPokemonDetailsListByUrl(processedList).then((res) => { filterPokemonData(res); });
            }).catch((err) => Error(err));
        } else {
            filterPokemonData([]);
            getPokemonData(true);
            props.isFilterEnable(false);
        }
    }

    const onGenderChangeHandler = (value: any, event: any) => {
        event.preventDefault();
        if (value.length) {
            props.isFilterEnable(true);
            getAllParallelCall(value).then((pokemonList) => {
                let processedList = pokemonList.map((res) => res.pokemon_species_details).flat();
                processedList = processedList.map((res) => 
                    `${baseURL}/pokemon${res.pokemon_species.url.split("pokemon-species")[1]}`
                );
                processedList = [...new Set(processedList)];
                if (processedList.length > SEARCH_SLICED) {
                    processedList = [
                        ...processedList.slice(0, SEARCH_SLICED),
                        ...processedList.slice(-SEARCH_SLICED)
                    ];
                }
                processedList = processedList.map((res) => ({ url: res }));
                getPokemonDetailsListByUrl(processedList).then((res) => { filterPokemonData(res); });
            }).catch((err) => Error(err));
        } else {
            filterPokemonData([]);
            getPokemonData(true);
            props.isFilterEnable(false);
        }
    }

    const setPokemonTypes = (data: any) => {
        if (data.length) {
            const processedData = data.map((item: any) => ({
                label: getCamleCaseString(item.name),
                value: item.url,
                url: item.url
            }));
            dispatch({
                type: "ACTIONS.SET_POKEMON_TYPE",
                payload: processedData
            });
        } else {
            dispatch({
                type: "ACTIONS.SET_POKEMON_TYPE",
                payload: []
            });
        }
    }

    const setPokemonGendersList = (genderList: any) => {
        const processedGenderList = genderList.map((item: any) => ({
            label: getCamleCaseString(item.name),
            value: item.url,
            url: item.url
        }));
        if (processedGenderList.length) {
            dispatch({
                type: "ACTIONS.SET_POKEMON_GENDER_LIST",
                payload: processedGenderList
            });
        } else {
            dispatch({
                type: "ACTIONS.SET_POKEMON_GENDER_LIST",
                payload: []
            });
        }
    }

    const getAllPokemonType = async () => {
        getPokemonTypes().then((res) => {
            setPokemonTypes(res.results);
        }).catch((err) => new Error(err));
    }

    const getPokemonGendersList = async () => {
        getPokemonGenders().then((res) => {
            setPokemonGendersList(res.results);
        }).catch((err) => new Error(err));
    }

    useEffect(() => {
        getAllPokemonType();
        getPokemonGendersList();
    }, []);

    return (
      <div className="filter-container">
        <div className="filter-wrap">
          <Row {...({ lg: 24, xl: 24 } as any)} className="filter-row-wrap show-grid">
            <Col lg={16} xl={16} xs={24} sm={24}>
              <div>
                <SearchFilter 
                  placeholder="Name or Number" 
                  inputClass="pokemon-search-filter" 
                  label="Search By" 
                  onChangeHandler={onSearchChangeHandler} 
                />
              </div>
            </Col>
            <Col lg={4} xl={4} xs={24} sm={24}>
              <div>
                <AppMultiSelectDropDown
                  placeholder="Select Types"
                  isOpen={isOpenTypeFilter}
                  data={pokemonsTypes}
                  label="Type"
                  onChangeHandler={onTypeChangeHandler}
                  onOpenHandler={onOpenTypeHandler}
                  onCloseHandler={onCloseTypeHandler}
                  onCleanHandler={onCleanTypeHandler}
                />
              </div>
            </Col>
            <Col lg={4} xl={4} xs={24} sm={24}>
              <div>
                <AppMultiSelectDropDown
                  placeholder="Select Gender"
                  isOpen={isOpenGendreFilter}
                  data={pokemonGenderList}
                  label="Gender"
                  onChangeHandler={onGenderChangeHandler}
                  onOpenHandler={onOpenGenderHandler}
                  onCloseHandler={onCloseGenderHandler}
                />
              </div>
            </Col>
          </Row>
        </div>
      </div>

    )
};

export default AppFilter;
