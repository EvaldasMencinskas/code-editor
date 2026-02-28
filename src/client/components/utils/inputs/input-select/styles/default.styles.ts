import { css } from 'styled-components';

export const CSSInputSelect = css`
  /** labelTop vars */
  --fontLabelTop: normal normal normal 14px/20px Open Sans;
  --letterSpacingLabelTop: 0px;
  --colorLabelTop: #6d6e71;

  /** Default styles */

  display: flex;
  flex-direction: column;

  /** labelTop */
  .InputSelect_labelTop {
    margin-bottom: 8px;

    font: var(--fontLabelTop);
    letter-spacing: var(--letterSpacingLabelTop);
    color: var(--colorLabelTop);
  }

  &.isDisabled {
    cursor: not-allowed;

    --colorLabelTop: #cccccc;
  }
`;
