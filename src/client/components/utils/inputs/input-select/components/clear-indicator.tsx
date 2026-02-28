import { SVGIconClear } from '@cIcons/svg/svg-icon-clear';
import React from 'react';
import { ClearIndicatorProps, GroupBase } from 'react-select';
import styled from 'styled-components';

export const ClearIndicator = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: ClearIndicatorProps<Option, IsMulti, Group>
) => {
  if (props?.selectProps?.isDisabled) return null;

  const {
    getStyles,
    innerProps: { ref, ...restInnerProps }
  } = props;
  return (
    <>
      <div
        {...restInnerProps}
        ref={ref}
        style={getStyles('clearIndicator', props) as React.CSSProperties}
      >
        <ContainerClearIcon className="_ClearIcon">
          <SVGIconClear />
        </ContainerClearIcon>
      </div>
    </>
  );
};

const ContainerClearIcon = styled.div`
  cursor: pointer;

  display: flex;
  align-items: center;
  justify-content: center;

  border-radius: 50%;

  :hover {
    background-color: #f2f4f4;
  }
`;
