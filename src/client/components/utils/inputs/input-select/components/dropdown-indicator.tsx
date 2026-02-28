import { SVGIconArrowDown2 } from '@cIcons/svg/svg-icon-arrow-down-2';
import React from 'react';
import { components, DropdownIndicatorProps, GroupBase } from 'react-select';
import styled from 'styled-components';

export const DropdownIndicator = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: DropdownIndicatorProps<Option, IsMulti, Group>
) => {
  if (props?.selectProps?.isDisabled) return null;

  return (
    <>
      <components.DropdownIndicator {...props}>
        <ContainerDropDownIcon className="_DropDownIcon">
          <SVGIconArrowDown2 />
        </ContainerDropDownIcon>
      </components.DropdownIndicator>
    </>
  );
};

const ContainerDropDownIcon = styled.div`
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  :hover {
    background-color: #f2f4f4;
  }
`;
