import { SVGIconClear } from '@cIcons/svg/svg-icon-clear';
import React from 'react';
import { components, GroupBase, MultiValueRemoveProps } from 'react-select';
import styled from 'styled-components';

export const MultiValueRemove = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: MultiValueRemoveProps<Option, IsMulti, Group>
) => {
  return (
    <>
      <components.MultiValueRemove {...props}>
        <ContainerValueRemoveIcon className="_ValueRemoveIcon">
          <SVGIconClear />
        </ContainerValueRemoveIcon>
      </components.MultiValueRemove>
    </>
  );
};

const ContainerValueRemoveIcon = styled.div`
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  :hover {
    background-color: #cccdcd;
  }

  svg {
    min-width: 20px;
    width: 20px;
    min-height: 20px;
    height: 20px;
  }
`;
