import React from 'react';
import { Grid, Row, Col } from 'rsuite';
import { getCamleCaseString } from '../../../constants/pokemon.types';
import ColorfulTag from '../colorfulTags/colorfulTag';
import { Pokemon, PokemonSpecies, PokemonTypeInfo } from '../../../types';
import './propertyCard.scss';
import '../../../styles/common.scss';

interface PropertyCardProps {
  speciesData: PokemonSpecies & {
    egg_groups: Array<{
      name: string;
      url: string;
    }>;
  };
  data: Pokemon;
  pokemonTypeData: PokemonTypeInfo & {
    damage_relations: {
      double_damage_from: Array<{
        name: string;
        url: string;
      }>;
    };
  };
}

const PropertyCard: React.FC<PropertyCardProps> = ({
  speciesData,
  data,
  pokemonTypeData
}) => (
  <div className="property-container">
    <Grid fluid>
      <Row className="show-grid">
        <Col xs={12} sm={12} lg={6} xl={6}>
          <div className="flex-col">
            <div>
              <span className="prop-header">Height</span>
            </div>
            <div className="prop-header-data">{data.height}</div>
          </div>
        </Col>
        <Col xs={12} sm={12} lg={6} xl={6}>
          <div className="flex-col">
            <div>
              <span className="prop-header">Weight</span>
            </div>
            <div className="prop-header-data">
              {data.weight / 10}
              {' '}
              Kg
            </div>
          </div>
        </Col>
        <Col xs={12} sm={12} lg={6} xl={6}>
          <div className="flex-col">
            <div>
              <span className="prop-header">Gender(s)</span>
            </div>
            <div className="prop-header-data">Male, Female</div>
          </div>
        </Col>
        <Col xs={12} sm={12} lg={6} xl={6}>
          <div className="flex-col">
            <div>
              <span className="prop-header">Egg Groups</span>
            </div>
            {speciesData.egg_groups.length > 0 && (
              speciesData.egg_groups.map((item, index) => (
                <span key={`egg-group-${item.name}`} className="prop-header-data">
                  {getCamleCaseString(item.name)}
                  {speciesData.egg_groups.length !== index + 1 && <span>,</span>}
                </span>
              ))
            )}
          </div>
        </Col>
      </Row>
      <Row className="show-grid pt-3">
        <Col xs={12} sm={12} lg={6} xl={6}>
          <div className="flex-col">
            <div>
              <span className="prop-header">Abilities</span>
            </div>
            {data.abilities.length > 0 && (
              data.abilities.map((item, index) => (
                <span key={`ability-${item.ability.name}`} className="prop-header-data">
                  {getCamleCaseString(item.ability.name)}
                  {data.abilities.length !== index + 1 && <span>,</span>}
                </span>
              ))
            )}
          </div>
        </Col>
        <Col xs={12} sm={12} lg={6} xl={6}>
          <div className="flex-col">
            <div>
              <span className="prop-header">Types</span>
            </div>
            <div className="prop-header-data">
              <div className="type-wrap">
                {data.types.length > 0 && (
                  data.types.map((item) => (
                    <ColorfulTag
                      className="pr-1"
                      key={`type-${item.type.name}`}
                      type={item.type.name}
                      text={getCamleCaseString(item.type.name)}
                    />
                  ))
                )}
              </div>
            </div>
          </div>
        </Col>
        <Col xs={12} sm={12} lg={12} xl={12}>
          <div className="flex-col">
            <div>
              <span className="prop-header">Weak Against</span>
            </div>
            <div className="prop-header-data type-wrap">
              {pokemonTypeData.damage_relations.double_damage_from.length > 0 && (
                pokemonTypeData.damage_relations.double_damage_from.map((item) => (
                  <ColorfulTag
                    key={`weakness-${item.name}`}
                    className="pr-1"
                    type={item.name}
                    text={getCamleCaseString(item.name)}
                  />
                ))
              )}
            </div>
          </div>
        </Col>
      </Row>
    </Grid>
  </div>
);

export default PropertyCard;
