import { FORM_REQUIRED_FIELD_COLOR } from '@gConstants/client/client-constants';
import { JoinClasses } from '@gUtils/client/join-classes';
import { Noop } from '@gUtils/noop';
import React from 'react';
import ReactSelect, { GroupBase, Props } from 'react-select';
import styled from 'styled-components';

import { ClearIndicator } from '../components/clear-indicator';
import { Control } from '../components/control';
import { DropdownIndicator } from '../components/dropdown-indicator';
import { IndicatorSeparator } from '../components/indicator-separator';
import { MultiValueContainer } from '../components/multi-value-container';
import { MultiValueRemove } from '../components/multi-value-remove';
import { ValueContainer } from '../components/value-container';
import * as CSSBackgroundCf1f3f4 from '../styles/background-c-f1f3f4.styles';
import * as CSSBorderC3d3d3d from '../styles/border-c-3d3d3d.styles';
import * as CSSBorderCc7cfd6 from '../styles/border-c-c7cfd6.styles';
import { CSSInputSelect } from '../styles/default.styles';
import * as CSSProfileInput from '../styles/profile-input.styles';

export const InputSelect = <
  IsMulti extends boolean = false,
  Options = G.TSelect,
  Group extends GroupBase<Options> = GroupBase<Options>
>(
  props: NInputSelect.TProps<IsMulti, Options, Group>
) => {
  const { styleColor = 'border-c-c7cfd6' } = props;

  const classNames = [
    props?.styleType ?? 'default',
    styleColor ?? 'border-c-c7cfd6',
    props?.propsSelect?.isDisabled ? 'isDisabled' : ''
  ]?.filter?.((v) => v);

  const stylesSelect =
    styleColor === 'background-c-f1f3f4'
      ? CSSBackgroundCf1f3f4.HandlerReactSelectStyles(props)
      : styleColor === 'border-c-c7cfd6'
        ? CSSBorderCc7cfd6.HandlerReactSelectStyles(props)
        : styleColor === 'border-c-3d3d3d'
          ? CSSBorderC3d3d3d.HandlerReactSelectStyles(props)
          : styleColor === 'profile-input'
            ? CSSProfileInput.HandlerReactSelectStyles(props)
            : Noop();

  return (
    <ContainerInputSelect
      className={JoinClasses('_InputSelect', ...classNames)}
    >
      {props?.propsSelect?.showLabelTop || props?.isRequiredField ? (
        <div style={{ display: 'flex' }}>
          {props?.propsSelect?.showLabelTop ? (
            <div className="InputSelect_labelTop">
              {props?.propsSelect?.labelTop ?? ''}
            </div>
          ) : null}

          {props?.isRequiredField ? (
            <div style={{ color: FORM_REQUIRED_FIELD_COLOR }}>*</div>
          ) : null}
        </div>
      ) : null}

      <ReactSelect
        noOptionsMessage={() => {
          return 'nėra pasirinkimų';
        }}
        loadingMessage={() => {
          return 'Kraunama...';
        }}
        {...props?.propsSelect}
        styles={{
          ...stylesSelect,
          ...props?.propsSelect?.styles
        }}
        components={{
          Control,
          MultiValueRemove,
          ClearIndicator,
          IndicatorSeparator,
          DropdownIndicator,
          ValueContainer,
          MultiValueContainer,
          ...props?.propsSelect?.components
        }}
      />
    </ContainerInputSelect>
  );
};

export namespace NInputSelect {
  export type TStyleType = 'default';

  export type TStyleColor =
    | 'border-c-c7cfd6'
    | 'border-c-3d3d3d'
    | 'background-c-f1f3f4'
    | 'border-cc7cfd6-productTags'
    | 'profile-input';

  export type TSelect<
    IsMulti extends boolean = false,
    Options = G.TSelect,
    Group extends GroupBase<Options> = GroupBase<Options>
  > = Props<Options, IsMulti, Group>;

  export type TProps<
    IsMulti extends boolean = false,
    Options = G.TSelect,
    Group extends GroupBase<Options> = GroupBase<Options>
  > = {
    styleType?: TStyleType;
    styleColor?: TStyleColor;
    minHeight?: '50' | '44' | '40' | '35' | '30';
    propsSelect?: TSelect<IsMulti, Options, Group>;
    isRequiredField?: boolean;
  };
}

const ContainerInputSelect = styled.div`
  /**
  * to change or add new color add new type to TStyleColor ex: 'background-c-f422fd'
  * then create new file in styles ex: styles/background-c-f422fd.styles.ts
  * then copy all css from existing styles/background-c-3b3e44.styles.ts to styles/background-c-f422fd.styles.ts
  * rename constants ex: CSSBackgroundC3b3e44 > CSSBackgroundCf422fd
  * in here depending on TStyleType add new condition &.background-c-f422fd like in &.background-c-3b3e44
  *   and import new styles
  *
  * to change or add new styles add new type to TStyleType ex: 'newStyle'
  * then create new file in styles ex: styles/new-style.styles.ts
  * then copy all css from existing styles/default.styles.ts to styles/new-style.styles.ts
  * rename constants adding at the end NewStyle ex: CSSInputNewStyle, CSSInputFloatingPlaceholderNewStyle, ...
  * in here copy &.default styles and paste under
  * rename &.default to &.newStyle 
  * change all imports with new ones:
  *   ex: CSSInput > CSSInputNewStyle, CSSInputFloatingPlaceholder > CSSInputFloatingPlaceholderNewStyle, ....
  * then go and edit your styles as you want in styles/new-style.styles.ts
  * or if you really so lazy, you can edit styles/default.styles.ts, but it's not recommended
  *
  * To add extra heights, paddings, borderRadius and so on... you can just add extra code to corresponding styles
  * in styles/default.styles.ts
  * Also don't forget to add new styles in examples for this components.
  */

  &.default {
    ${CSSInputSelect}

    &.background-c-5348b2 {
      ${CSSBackgroundCf1f3f4.CSSBackgroundCf1f3f4}
    }

    &.border-c-c7cfd6 {
      ${CSSBorderCc7cfd6.CSSBorderCc7cfd6}
    }

    &.border-c-3d3d3d {
      ${CSSBorderC3d3d3d.CSSBorderC3d3d3d}
    }

    &.profile-input {
      ${CSSProfileInput.CSSProfileInput}
    }
  }
`;
