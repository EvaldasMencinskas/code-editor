import { SVGIconClear } from '@cIcons/svg/svg-icon-clear';
import { SVGIconPasswordHide } from '@cIcons/svg/svg-icon-password-hide';
import { SVGIconPasswordShow } from '@cIcons/svg/svg-icon-password-show';
import { FORM_REQUIRED_FIELD_COLOR } from '@gConstants/client/client-constants';
import { JoinClasses } from '@gUtils/client/join-classes';
import { Omit } from '@gUtils/omit';
import React from 'react';
import styled from 'styled-components';

import { CSSBackgroundCf1f3f4 } from './styles/background-c-f1f3f4.styles';
import {
  CSSInput,
  CSSInputBorderRadius,
  CSSInputFloatingPlaceholder,
  CSSInputHeight,
  CSSInputIconLeft,
  CSSInputIconRight
} from './styles/default.styles';
import { CSSProfileInput } from './styles/profile-input.styles';

const GetIconLeft = (
  propsInput?: NInput.TProps['propsInput'],
  iconLeft?: NInput.TIconLeft
) => {
  if (!iconLeft && !propsInput?.type) return <></>;
};

const GetIconRight = (iconRight?: NInput.TIconRight) => {
  if (!iconRight) return <></>;
};

export const Input = React.forwardRef<HTMLInputElement, NInput.TProps>(
  (props, ref) => {
    const reactIdInput = React.useId();
    const idInput = props?.propsInput?.id ?? reactIdInput;

    const refInput = (props?.propsInput?.ref ??
      ref) as React.RefObject<HTMLInputElement>;

    const [showPassword, setShowPassword] = React.useState(false);

    const classNames = [
      props?.styleType ?? 'default',
      props?.styleColor ?? 'border-c-c7cfd6',
      props?.msgError ? 'isError' : '',
      props?.showIconLeft ? 'iconLeft' : '',
      props?.showIconRight ||
      props?.showIconPassword ||
      props?.showIconClearable
        ? 'iconRight'
        : '',
      props?.propsInput?.disabled ? 'isDisabled' : '',
      props?.floatingPlaceholder ? 'floatingPlaceholder' : '',
      `h-${props?.heightInput ?? '50'}`,
      `br-${props?.borderRadiusInput ?? '7'}`,
      props?.isFocus ? 'isFocus' : '',
      props?.customIconLeft ? 'customIconLeft' : '',
      props?.customIconRight ? 'customIconRight' : '',
      props?.onClickLeftIcon ? 'onClickLeftIcon' : '',
      props?.onClickRightIcon ? 'onClickRightIcon' : ''
    ]?.filter?.((v) => v);

    const iconLeft =
      props?.customIconLeft ?? GetIconLeft(props?.propsInput, props?.iconLeft);
    const iconRight = props?.customIconRight ?? GetIconRight(props?.iconRight);

    return (
      <ContainerInput className={JoinClasses(`_Input`, ...classNames)}>
        {props?.showLabelTop || props?.isRequiredField ? (
          <div style={{ display: 'flex' }}>
            {props?.showLabelTop ? (
              <label htmlFor={idInput} className="Input_labelTop">
                {props?.labelTop ?? ''}
              </label>
            ) : null}

            {props?.isRequiredField ? (
              <div style={{ color: FORM_REQUIRED_FIELD_COLOR }}>*</div>
            ) : null}
          </div>
        ) : null}
        <div className="Input_inputWrapper">
          {props?.showIconLeft ? (
            <div className="Input_inputWrapper_iconLeft">
              <div onClick={(e) => props?.onClickLeftIcon?.(e)}>{iconLeft}</div>
            </div>
          ) : null}

          <input
            {...Omit(props?.propsInput)}
            ref={refInput}
            id={idInput}
            type={showPassword ? undefined : props?.propsInput?.type}
            placeholder=" "
          />

          {props?.propsInput?.placeholder ? (
            <label htmlFor={idInput}>{props?.propsInput?.placeholder}</label>
          ) : null}

          {props?.showIconRight && !props?.propsInput?.disabled ? (
            <div className="Input_inputWrapper_iconRight">
              <div
                tabIndex={-1}
                onClick={(e) => {
                  props?.onClickRightCalendarIcon?.(e);
                }}
              >
                {iconRight}
              </div>
            </div>
          ) : null}

          {props?.showIconClearable &&
          props?.propsInput?.value &&
          props?.showIconLeft &&
          !props?.showIconRight &&
          !props?.propsInput?.disabled ? (
            <div className="Input_inputWrapper_iconRight">
              <div
                tabIndex={-1}
                onClick={(e) => {
                  props?.onClickRightIcon?.(e);
                }}
              >
                <SVGIconClear />
              </div>
            </div>
          ) : null}

          {props?.showIconPassword && !props?.propsInput?.disabled ? (
            <div className="Input_inputWrapper_iconRight">
              <div
                tabIndex={-1}
                onClick={(e) => {
                  setShowPassword((previous) => {
                    props?.onClickRightIcon?.(e, { showPassword: !previous });

                    return !previous;
                  });
                }}
              >
                {showPassword ? (
                  <SVGIconPasswordShow />
                ) : (
                  <SVGIconPasswordHide />
                )}
              </div>
            </div>
          ) : null}
        </div>
      </ContainerInput>
    );
  }
);

export namespace NInput {
  export type TInput = React.DetailedHTMLProps<
    React.InputHTMLAttributes<HTMLInputElement>,
    HTMLInputElement
  >;

  export type TStyleType = 'default';

  export type TStyleColor = 'background-c-f1f3f4' | 'profile-input';

  export type THeightInput = '50' | '49' | '40' | '36';

  export type TBorderRadiusInput = '0' | '7';

  export type TIconLeft =
    | 'SVGIconEmail'
    | 'SVGIconLock'
    | 'SVGIconEuro'
    | 'SVGIconSearchLeft2';

  export type TIconRight = 'SVGIconClear' | 'SVGIconSearchLeft2';

  export type TOnClickRightIcon = { showPassword?: boolean };

  export type TProps = {
    propsInput: TInput;
    styleType?: TStyleType;
    styleColor?: TStyleColor;
    labelTop?: React.ReactNode;
    msgError?: React.ReactNode;
    floatingPlaceholder?: boolean;
    heightInput?: THeightInput;
    borderRadiusInput?: TBorderRadiusInput;
    isFocus?: boolean;
    isRequiredField?: boolean;
    tooltipText?: React.ReactNode;

    /** show */
    showLabelTop?: boolean;
    showIconLeft?: boolean;
    showIconRight?: boolean;
    showIconPassword?: boolean;
    showIconClearable?: boolean;

    /** icons */
    iconLeft?: TIconLeft;
    customIconLeft?: React.ReactNode;
    iconRight?: TIconRight;
    customIconRight?: React.ReactNode;

    /** onClick */
    onClickLeftIcon?: (e: React.MouseEvent<HTMLDivElement, MouseEvent>) => void;
    onClickRightCalendarIcon?: (
      e: React.MouseEvent<HTMLDivElement, MouseEvent>
    ) => void;
    onClickRightIcon?: (
      e: React.MouseEvent<HTMLDivElement, MouseEvent>,
      data?: TOnClickRightIcon
    ) => void;
  };
}

const ContainerInput = styled.div`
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
  */

  &.default {
    ${CSSInput}
    ${CSSInputHeight}
    ${CSSInputBorderRadius}

    &.floatingPlaceholder {
      ${CSSInputFloatingPlaceholder}
    }

    &.iconLeft {
      ${CSSInputIconLeft}
    }

    &.iconRight {
      ${CSSInputIconRight}
    }

    &.background-c-f1f3f4 {
      ${CSSBackgroundCf1f3f4}
    }

    &.profile-input {
      ${CSSProfileInput}
    }
  }
`;
