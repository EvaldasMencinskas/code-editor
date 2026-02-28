import { SVGIconArrowLeft } from '@cIcons/svg/svg-icon-arrow-left';
import { SVGIconArrowRight } from '@cIcons/svg/svg-icon-arrow-right';
import { SVGIconBag } from '@cIcons/svg/svg-icon-bag';
import { SVGIconCamera } from '@cIcons/svg/svg-icon-camera';
import { SVGIconClose1 } from '@cIcons/svg/svg-icon-close-1';
import { SVGIconDownload } from '@cIcons/svg/svg-icon-download';
import { SVGIconExit } from '@cIcons/svg/svg-icon-exit';
import { SVGIconEye } from '@cIcons/svg/svg-icon-eye';
import { SVGIconEyeWithoutLine } from '@cIcons/svg/svg-icon-eye-without-line';
import { SVGIconGear } from '@cIcons/svg/svg-icon-gear';
import { SVGIconPencil } from '@cIcons/svg/svg-icon-pencil';
import { SVGIconPlus } from '@cIcons/svg/svg-icon-plus';
import { SVGIconProfile } from '@cIcons/svg/svg-icon-profile';
import { SVGIconSearchLeft } from '@cIcons/svg/svg-icon-search-left';
import { SVGIconUpload } from '@cIcons/svg/svg-icon-upload';
import { SVGIconView2 } from '@cIcons/svg/svg-icon-view-2';
import { JoinClasses } from '@gUtils/client/join-classes';
import React from 'react';
import styled from 'styled-components';

import { CSSBackgroundCFFFFFFProfileNav } from './styles/background-c-ffffff-profile-nav.styles';
import { CSSBackgroundCFFFFFFt8A5888 } from './styles/background-c-ffffff-t-8a5888.styles';
import { CSSBorderCd91919Delete } from './styles/border-c-d91919-delete.styles';
import {
  CSSButton,
  CSSButtonBorder,
  CSSButtonBorderRadius,
  CSSButtonFontFamily,
  CSSButtonHeight,
  CSSButtonIconPlacement,
  CSSButtonPaddingSide,
  CSSButtonTextAlign
} from './styles/default.styles';
import { CSSTextC000000 } from './styles/text-c-000000.styles';

const GetIcon = (iconName?: NButton.TIconName) => {
  if (!iconName) return <></>;

  if (iconName === 'SVGIconPlus') return <SVGIconPlus />;
  if (iconName === 'SVGIconView2') return <SVGIconView2 />;
  if (iconName === 'SVGIconClose1') return <SVGIconClose1 />;
  if (iconName === 'SVGIconEye') return <SVGIconEye />;
  if (iconName === 'SVGIconEyeWithoutLine') return <SVGIconEyeWithoutLine />;
  if (iconName === 'SVGIconSearchLeft') return <SVGIconSearchLeft />;
  if (iconName === 'SVGIconProfile') return <SVGIconProfile />;
  if (iconName === 'SVGIconBag') return <SVGIconBag />;
  if (iconName === 'SVGIconGear') return <SVGIconGear />;
  if (iconName === 'SVGIconExit') return <SVGIconExit />;
  if (iconName === 'SVGIconPencil') return <SVGIconPencil />;
  if (iconName === 'SVGIconUpload') return <SVGIconUpload />;
  if (iconName === 'SVGIconCamera') return <SVGIconCamera />;
  if (iconName === 'SVGIconDownload') return <SVGIconDownload />;
  if (iconName === 'SVGIconArrowLeft') return <SVGIconArrowLeft />;
  if (iconName === 'SVGIconArrowRight') return <SVGIconArrowRight />;
};

export const Button = React.forwardRef<HTMLButtonElement, NButton.TProps>(
  (props, ref) => {
    const reactIdButton = React.useId();
    const idButton = props?.propsButton?.id ?? reactIdButton;

    const buttonRef = React.useRef<HTMLButtonElement>(null);
    const widthRef = React.useRef<number | null>(null);

    const classNames = [
      props?.iconName ?? '',
      props?.iconPlacement ?? '',
      props?.styleType ?? 'default',
      props?.styleColor ?? 'background-c-ffffff-profile-nav',
      props?.isLoading ? 'isLoading' : '',
      `h-${props?.heightButton ?? '50'}`,
      `ps-${props?.paddingSideButton ?? ''}`,
      `br-${props?.borderRadiusButton ?? '7'}`,
      props?.propsButton?.disabled ? 'isDisabled' : '',
      props?.fontFamily ? `ff-${props?.fontFamily}` : '',
      props?.noBorder ? 'border-none' : '',
      props?.active ? 'isActive' : '',
      props?.textAlign ? `ta-${props?.textAlign}` : '',
      !props?.children && props?.iconName ? 'iconOnly' : ''
    ]?.filter?.((v) => v);

    const icon = GetIcon(props?.iconName);

    // Combine refs
    const combinedRef = React.useCallback(
      (node: HTMLButtonElement | null) => {
        (
          buttonRef as React.MutableRefObject<HTMLButtonElement | null>
        ).current = node;

        // Capture width when ref is set and button is not loading
        if (node && !props?.isLoading) {
          widthRef.current = node.offsetWidth;
        }

        if (typeof ref === 'function') {
          ref(node);
        } else if (ref) {
          (ref as React.MutableRefObject<HTMLButtonElement | null>).current =
            node;
        }
      },
      [ref, props?.isLoading]
    );

    return (
      <ContainerButton
        {...props?.propsButton}
        ref={combinedRef}
        id={idButton}
        className={JoinClasses(`'_Button'`, ...classNames)}
        style={{
          ...props?.propsButton?.style,
          ...(props?.isLoading &&
            widthRef.current && { width: `${widthRef.current}px` })
        }}
      >
        {props?.iconPlacement === 'left' ? icon : null}
        {props?.children || null}
        {props?.iconPlacement === 'right' ? icon : null}
      </ContainerButton>
    );
  }
);

export namespace NButton {
  export type TButton = React.DetailedHTMLProps<
    React.ButtonHTMLAttributes<HTMLButtonElement>,
    HTMLButtonElement
  >;

  export type TFontFamily = 'Open_Sans' | 'Lato';

  export type TIconName =
    | 'SVGIconPlus'
    | 'SVGIconView2'
    | 'SVGIconClose1'
    | 'SVGIconEye'
    | 'SVGIconEyeWithoutLine'
    | 'SVGIconSearchLeft'
    | 'SVGIconProfile'
    | 'SVGIconBag'
    | 'SVGIconGear'
    | 'SVGIconExit'
    | 'SVGIconPencil'
    | 'SVGIconUpload'
    | 'SVGIconCamera'
    | 'SVGIconDownload'
    | 'SVGIconArrowLeft'
    | 'SVGIconArrowRight';

  export type TStyleType = 'default';

  export type TStyleColor =
    | 'text-c-c000000'
    | 'background-c-ffffff-t-8a5888'
    | 'background-c-ffffff-profile-nav'
    | 'border-c-d91919-delete';

  export type THeightButton =
    | '19'
    | '32'
    | '35'
    | '37'
    | '38'
    | '39'
    | '40'
    | '43'
    | '49'
    | '50'
    | '70'
    | '90';

  export type TPaddingSideButton = '0' | '10' | '13' | '15' | '20';

  export type TBorderRadiusButton = '0' | '6' | '7' | '9';

  export type TIconPlacement = 'left' | 'right';

  export type TTextAlign = 'left' | 'center' | 'right';

  export type TProps = React.PropsWithChildren<{
    propsButton: TButton;
    iconName?: TIconName;
    styleType?: TStyleType;
    styleColor?: TStyleColor;
    isLoading?: boolean;
    heightButton?: THeightButton;
    iconPlacement?: TIconPlacement;
    paddingSideButton?: TPaddingSideButton;
    borderRadiusButton?: TBorderRadiusButton;
    fontFamily?: TFontFamily;
    noBorder?: boolean;
    active?: boolean;
    textAlign?: TTextAlign;
  }>;
}

const ContainerButton = styled.button`
  /**
  * to change or add new color add new type to TStyleColor ex: 'background-c-f422fd'
  * then create new file in styles ex: styles/background-c-f422fd.styles.ts
  * then copy all css from existing styles/background-c-5348b2.styles.ts to styles/background-c-f422fd.styles.ts
  * rename constants ex: CSSBackgroundC5348b2 > CSSBackgroundCf422fd
  * in here depending on TStyleType add new condition &.background-c-f422fd like in &.background-c-5348b2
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
    ${CSSButton}
    ${CSSButtonHeight}
    ${CSSButtonPaddingSide}
    ${CSSButtonBorderRadius}
    ${CSSButtonIconPlacement}
    ${CSSButtonFontFamily}
    ${CSSButtonBorder}
    ${CSSButtonTextAlign}

    &.text-c-c000000 {
      ${CSSTextC000000}
    }

    &.background-c-ffffff-t-8a5888 {
      ${CSSBackgroundCFFFFFFt8A5888}
    }

    &.background-c-ffffff-profile-nav {
      ${CSSBackgroundCFFFFFFProfileNav}
    }

    &.border-c-d91919-delete {
      ${CSSBorderCd91919Delete}
    }
  }
`;
