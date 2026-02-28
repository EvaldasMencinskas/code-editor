/* eslint-disable @typescript-eslint/no-unused-vars */
import { GroupBase } from 'react-select';

declare module 'react-select/dist/declarations/src/Select' {
  export interface Props<
    Option,
    IsMulti extends boolean,
    Group extends GroupBase<Option>
  > {
    labelTop?: React.ReactNode;
    labelNoHideOptionsMultiSelect?: (selectedCount: number) => React.ReactNode;
    msgError?: React.ReactNode;

    /** show */
    showLabelTop?: boolean;
    showIconLeft?: boolean;
    showIconRight?: boolean;
    showCheckboxInMenu?: boolean;
    showCheckedDotInMenu?: boolean;
    floatingPlaceholder?: boolean;
    showLabelNoHideOptionsMultiSelect?: boolean;
    hideIndicatorSeparator?: boolean;

    /** icons */
    iconLeft?: React.ReactNode;
    customIconLeft?: React.ReactNode;
    iconRight?: React.ReactNode;
    customIconRight?: React.ReactNode;

    /** onClick */
    onClickLeftIcon?: () => void;
    onClickRightIcon?: () => void;
  }
}
