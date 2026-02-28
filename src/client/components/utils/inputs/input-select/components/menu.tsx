import React from 'react';
import { components, GroupBase, MenuProps } from 'react-select';

export const Menu = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: MenuProps<Option, IsMulti, Group>
) => {
  return (
    <>
      <components.Menu<Option, IsMulti, Group> {...props}>
        {props.children}
      </components.Menu>
    </>
  );
};
