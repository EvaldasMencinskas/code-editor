import { css } from 'styled-components';

export const CSSTextC000000 = css`
  /** button vars */
  --colorButton: #5a5a5a;
  --borderButton: none;
  --backgroundColorButton: transparent;

  /** loader vars */
  --backgroundColorLoader: #5a5a5a;

  text-decoration: none;

  /** Default styles */
  &.SVGIconPlus {
    .SVGIcon_colorStroke {
      stroke: #5a5a5a;
    }
  }

  &.SVGIconClose1 {
    > svg {
      width: 20px;
      height: 20px;
    }

    svg path {
      stroke: #ffffff;
    }
  }
  /** */

  /** Default styles hover */
  :hover {
    --colorButton: #3d3d3d;
    --backgroundColorButton: transparent;
    --backgroundColorLoader: #3d3d3d;

    background-color: transparent;
    color: #3d3d3d;
    transform: none;
    text-decoration: none;

    &.SVGIconPlus {
      .SVGIcon_colorStroke {
        stroke: #3d3d3d;
      }
    }
  }
  /** */

  /** Default styles active */
  :active {
    --colorButton: #868686;
    --backgroundColorButton: transparent;
    --backgroundColorLoader: #868686;

    text-decoration: none;

    &.SVGIconPlus {
      .SVGIcon_colorStroke {
        stroke: #868686;
      }
    }
  }
  /** */

  /** Default styles hover, active */
  /** */

  /** Default styles disabled */
  &.isDisabled {
    /** button vars */
    --backgroundColorButton: transparent;
    --borderButton: none;
    --colorButton: #cccccc;

    /** loader vars */
    --backgroundColorLoader: #cccccc;

    text-decoration: none;

    &.SVGIconPlus {
      .SVGIcon_colorStroke {
        stroke: #cccccc;
      }
    }
  }
`;
