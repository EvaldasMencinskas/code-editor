import { css } from 'styled-components';

export const CSSButton = css`
  --transition: 0.3s ease all;

  /** button vars */
  --minHeightButton: 49px;
  --paddingSideButton: 20px;
  --backgroundColorButton: #ffffff;
  --borderRadiusButton: 7px;
  --borderButton: inset 0 0 0 1px #0a0a0a;
  --fontButton: normal normal 600 14px/19px Open Sans;
  --letterSpacingButton: 0px;
  --colorButton: #0a0a0a;

  /** loader vars */
  --backgroundColorLoader: #ffffff;

  /** Default styles */

  :hover {
    background-color: #0a0a0a;
    transform: translateY(-1px);
    color: #ffffff;
  }

  :hover svg path {
    stroke: #fff;
  }
  :hover svg circle {
    stroke: #fff;
  }
  :hover svg rect {
    stroke: #fff;
  }

  cursor: pointer;

  min-height: var(--minHeightButton);

  display: flex;
  align-items: center;
  justify-content: center;

  padding: 4px var(--paddingSideButton);

  box-shadow: var(--borderButton);

  border-radius: var(--borderRadiusButton);

  background-color: var(--backgroundColorButton);

  font: var(--fontButton);
  letter-spacing: var(--letterSpacingButton);
  color: var(--colorButton);

  transition: var(--transition);

  /** loader */
  .bubble_loader {
    background-color: var(--backgroundColorLoader);
  }
  /** */

  /** Default styles disabled */
  &.isDisabled {
    cursor: not-allowed;
    background-color: transparent;

    :hover {
      background-color: transparent;
    }
  }
  /** */

  /** Maintain button width when loading */
  &.isLoading {
    background-color: transparent;

    :hover {
      background-color: transparent;
    }
  }
  /** */
`;

export const CSSButtonHeight = css`
  &.h-19 {
    --minHeightButton: 19px;
    --paddingSideButton: 0px;
    --fontButton: normal normal 14px/19px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-32 {
    --minHeightButton: 35px;
    --paddingSideButton: 10px;
    --fontButton: normal normal normal 14px/19px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-35 {
    --minHeightButton: 35px;
    --paddingSideButton: 10px;
    --fontButton: normal normal normal 14px/19px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-37 {
    --minHeightButton: 37px;
    --paddingSideButton: 10px;
    --fontButton: normal normal 600 14px/19px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-38 {
    --minHeightButton: 38px;
    --paddingSideButton: 10px;
    --fontButton: normal normal 600 13px/18px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-39 {
    --minHeightButton: 39px;
    --paddingSideButton: 13px;
    --fontButton: normal normal 600 14px/19px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-40 {
    --minHeightButton: 40px;
    --paddingSideButton: 13px;
    --fontButton: normal normal 14px/19px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-43 {
    --minHeightButton: 43px;
    --paddingSideButton: 15px;
    --fontButton: normal normal 600 14px/19px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-49 {
    --minHeightButton: 49px;
    --paddingSideButton: 20px;
    --fontButton: normal normal 600 14px/19px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-50 {
    --minHeightButton: 50px;
    --paddingSideButton: 20px;
    --fontButton: normal normal 600 15px/20px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-70 {
    --minHeightButton: 70px;
    --paddingSideButton: 20px;
    --fontButton: normal normal 600 15px/20px Open Sans;
    --letterSpacingButton: 0px;
  }

  &.h-90 {
    --minHeightButton: 90px;
    --paddingSideButton: 20px;
    --fontButton: normal normal 600 24px/22px Open Sans;
    --letterSpacingButton: 0px;
  }
`;

export const CSSButtonPaddingSide = css`
  &.ps-0 {
    --paddingSideButton: 0px;
  }

  &.ps-10 {
    --paddingSideButton: 10px;
  }

  &.ps-13 {
    --paddingSideButton: 13px;
  }

  &.ps-15 {
    --paddingSideButton: 15px;
  }

  &.ps-20 {
    --paddingSideButton: 20px;
  }
`;

export const CSSButtonBorderRadius = css`
  &.br-0 {
    --borderRadiusButton: 0px;
  }
  &.br-6 {
    --borderRadiusButton: 6px;
  }

  &.br-7 {
    --borderRadiusButton: 7px;
  }

  &.br-9 {
    --borderRadiusButton: 9px;
  }
`;

export const CSSButtonIconPlacement = css`
  &.left {
    > svg {
      margin-right: 5px;
    }
  }

  &.right {
    > svg {
      margin-left: 5px;
    }
  }

  /* Icon-only button - remove margins for perfect centering */
  &.iconOnly.left > svg {
    margin-right: 0;
  }

  &.iconOnly.right > svg {
    margin-left: 0;
  }
`;

export const CSSButtonFontFamily = css`
  &.ff-Open_Sans {
    font-family: 'Open Sans';
  }

  &.ff-Lato {
    font-family: 'Lato';
  }
`;

export const CSSButtonBorder = css`
  &.border-none {
    --borderButton: none;
  }
`;

export const CSSButtonTextAlign = css`
  &.ta-left {
    justify-content: flex-start;
  }

  &.ta-center {
    justify-content: center;
  }

  &.ta-right {
    justify-content: flex-end;
  }
`;
