import { css } from 'styled-components';

export const CSSBackgroundCFFFFFFt8A5888 = css`
  /** button vars */
  --backgroundColorButton: #ffffff;
  --borderButton: 0 0 0 1px #ffffff;
  --colorButton: #5a5a5a;

  /** loader vars */
  --backgroundColorLoader: #5a5a5a;

  /** Override base button styles */
  background-color: #ffffff;
  color: #fff;

  /** Default styles */
  &.SVGIconPlus {
    .SVGIcon_colorStroke {
      stroke: #fff;
    }
  }

  &.SVGIconBin {
    .SVGIcon_colorFill {
      stroke: #fff;
    }
  }
  /** */

  /** Default styles hover */
  :hover {
    --borderButton: 0 0 0 1px #ffffff;
    --colorButton: #0a0a0a;

    background-color: var(--backgroundColorButton);
    color: #0a0a0a;
    transform: translateY(-1px);
  }
  /** */

  /** Default styles active */
  :active {
    --backgroundColorButton: #ffffff;
    --borderButton: 0 0 0 1px #ffffff;
    --colorButton: #0a0a0a;

    background-color: #ffffff;
    color: #0a0a0a;
  }

  /** Default styles disabled */
  &.isDisabled {
    /** button vars */
    --backgroundColorButton: #f1f3f4;
    --borderButton: 0 0 0 1px #f1f3f4;
    --colorButton: #cccccc;

    /** loader vars */
    --backgroundColorLoader: #ffffff;

    &.SVGIconPlus {
      .SVGIcon_colorStroke {
        stroke: #cccccc;
      }
    }

    &.SVGIconBin {
      .SVGIcon_colorFill {
        fill: #cccccc;
      }
    }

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
    --backgroundColorButton: #ffffff;
    --borderButton: 0 0 0 1px #ffffff;
    --colorButton: #0a0a0a;

    background-color: #ffffff;
    color: #0a0a0a;

    /* Prevent hover override when active */
    :hover {
      background-color: #ffffff;
      color: #0a0a0a;
      transform: none;
    }
  }
  /** */
`;
