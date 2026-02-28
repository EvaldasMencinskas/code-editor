import {
  CLASS_NAME_MAIN,
  LAYOUT_WIDTH,
  PAGE_PADDING_SIDE_DESKTOP,
  PAGE_PADDING_SIDE_MOBILE,
  PAGE_PADDING_SIDE_TABLET
} from '@gConstants/client/client-constants';
import { BreakpointsDict, med } from '@gUtils/client/breakpoint';
import { css } from 'styled-components';

export const CSSLayout = css`
  --screenWidth: 0px;
  --screenHeight: 0px;
  --layoutWidth: ${LAYOUT_WIDTH}px;

  --pagePaddingSide: ${PAGE_PADDING_SIDE_DESKTOP}px;

  --layoutMinHeightPercent: max(100%, env(safe-area-inset-bottom));
  --layoutMinHeightVh: max(100vh, env(safe-area-inset-bottom));
  --pageWidth: 100%;

  --transitionLayout: all 0.3s ease-in;

  @media print {
    display: block !important;

    .${CLASS_NAME_MAIN} {
      max-width: 100vw;

      display: block !important;

      > div {
        :first-child {
          display: block !important;

          padding: 0;
        }
      }
    }
  }

  min-height: var(--layoutMinHeightPercent);
  min-height: var(--layoutMinHeightVh);

  flex: 1;
  display: flex;
  flex-direction: column;

  /** desktop */
  ${med.min.md} {
    --pagePaddingSide: ${PAGE_PADDING_SIDE_DESKTOP}px;
  }

  /** tablet */
  ${med.custom({
    min: BreakpointsDict.tablet.min,
    max: BreakpointsDict.tablet.max
  })} {
    --pagePaddingSide: ${PAGE_PADDING_SIDE_TABLET}px;
  }

  /** mobile */
  ${med.max.sm} {
    --pagePaddingSide: ${PAGE_PADDING_SIDE_MOBILE}px;
  }

  /**
  * for client side only
  */
  ${(props) => {
    if (props?.theme?.isAppReady) {
      return css`
        --screenWidth: ${props?.theme?.cssVars?.screenWidth}px;
        --screenHeight: ${props?.theme?.cssVars?.screenHeight}px;
        --layoutWidth: ${props?.theme?.cssVars?.layoutWidth}px;
        --pagePaddingSide: ${props?.theme?.cssVars?.pagePaddingSide}px;
      `;
    }
  }}
`;

export namespace NCSSLayout {
  export type TStyle = {
    classNames: string[];
  };
}
