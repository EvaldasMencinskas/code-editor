import React from 'react';
import { components, GroupBase, MenuListProps } from 'react-select';

export const MenuList = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: MenuListProps<Option, IsMulti, Group>
) => {
  return (
    <>
      <components.MenuList {...props}>{props.children}</components.MenuList>
    </>
  );
};
