import React from 'react';
import { GroupBase, IndicatorSeparatorProps } from 'react-select';
import styled from 'styled-components';

export const IndicatorSeparator = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: IndicatorSeparatorProps<Option, IsMulti, Group>
) => {
  if (props?.selectProps?.isDisabled) return null;
  if (props?.selectProps?.hideIndicatorSeparator) return null;

  return <ContainerIndicatorSeparator />;
};

const ContainerIndicatorSeparator = styled.div`
  width: 1px;
  height: 30px;

  margin-right: 7px;

  background-color: #c7cfd6;
`;
