import { css } from 'styled-components';

export const CSSBorderCd91919Delete = css`
  /** button vars */
  --backgroundColorButton: #ffffff;
  --borderButton: inset 0 0 0 1px #d91919;
  --colorButton: #d91919;

  /** loader vars */
  --backgroundColorLoader: #d91919;

  /** Override base button styles */
  background-color: #ffffff;
  color: #d91919;

  /** Default styles disabled */
  &.isDisabled {
    /** button vars */
    --backgroundColorButton: #f1f3f4;
    --borderButton: inset 0 0 0 1px #e0e0e0;
    --colorButton: #cccccc;

    /** loader vars */
    --backgroundColorLoader: #cccccc;
  }
  /** */

  /** Hover state */
  :hover:not(.isDisabled) {
    background-color: #fff5f5;
    color: #c11717;
    border-color: #c11717;
    transform: none;

    svg path {
      stroke: #c11717;
    }
    svg circle {
      stroke: #c11717;
    }
    svg rect {
      stroke: #c11717;
    }
  }

  /** Active state (when button is being clicked) */
  &.isActive:hover {
    background-color: #ffe5e5;
    color: #a01515;
  }

  .Button_r1 {
    transition: 0.2s ease all;

    display: flex;
    align-items: center;
    justify-content: center;

    font-family: 'Open Sans', sans-serif;
    font-weight: 600;

    width: 100%;
    height: 100%;

    background-color: var(--backgroundColorButton);
    box-shadow: var(--borderButton);
    color: var(--colorButton);

    svg path {
      stroke: var(--colorButton);
    }
    svg circle {
      stroke: var(--colorButton);
    }
    svg rect {
      stroke: var(--colorButton);
    }
  }
`;
