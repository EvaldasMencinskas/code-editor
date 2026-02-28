import React from 'react';
import { components, GroupBase, PlaceholderProps } from 'react-select';

export const Placeholder = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: PlaceholderProps<Option, IsMulti, Group>
) => {
  return (
    <>
      <components.Placeholder {...props} />
    </>
  );
};
