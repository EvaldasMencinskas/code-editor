import React from 'react';
import { components, GroupBase, MultiValueGenericProps } from 'react-select';

export const MultiValueContainer = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: MultiValueGenericProps<Option, IsMulti, Group>
) => {
  if (props?.selectProps?.showLabelNoHideOptionsMultiSelect) return null;

  return (
    <>
      <components.MultiValueContainer {...props}>
        {props?.children}
      </components.MultiValueContainer>
    </>
  );
};
