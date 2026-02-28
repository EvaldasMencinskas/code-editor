import { css } from 'styled-components';

export const CSSBackgroundCFFFFFFProfileNav = css`
  /** button vars */
  --backgroundColorButton: #ffffff;
  --borderButton: inset 0 0 0 1px #e0e0e0;
  --colorButton: #8a8a8a;

  /** loader vars */
  --backgroundColorLoader: #8a8a8a;

  /** Override base button styles */
  background-color: #ffffff;
  color: #3d3d3d;

  /** Default styles disabled */
  &.isDisabled {
    /** button vars */
    --backgroundColorButton: #f1f3f4;
    --borderButton: inset 0 0 0 1px #e0e0e0;
    --colorButton: #cccccc;

    /** loader vars */
    --backgroundColorLoader: #ffffff;

    background-color: transparent;

    :hover {
      background-color: transparent;
    }
  }
  /** */

  /** Loading state */
  &.isLoading {
    background-color: transparent;
    --borderButton: none;

    :hover {
      background-color: transparent;
    }
  }
  /** */

  /** Active state (when active prop is true) */
  &.isActive {
    background-color: #3d3d3d;
    color: #fff;

    svg path {
      stroke: #fff;
    }
    svg circle {
      stroke: #fff;
    }
    svg rect {
      stroke: #fff;
    }
  }

  /* Prevent hover override when active */
  :hover {
    background-color: #f5f2ed;
    color: #0a0a0a;
    transform: none;

    svg path {
      stroke: #0a0a0a;
    }
    svg circle {
      stroke: #0a0a0a;
    }
    svg rect {
      stroke: #0a0a0a;
    }
  }
  /** */

  &.border-none {
    --borderButton: none;
  }
`;
