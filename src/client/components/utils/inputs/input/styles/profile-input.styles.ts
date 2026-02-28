import { FORM_FIELD_ERROR_BORDER_COLOR } from '@gConstants/client/client-constants';
import { css } from 'styled-components';

export const CSSProfileInput = css`
  /* v1.0.1 - Grey label color */
  --transition: 0.3s ease all;

  /** labelTop vars */
  --fontLabelTop: normal normal 600 14px/20px Open Sans;
  --letterSpacingLabelTop: 0px;
  --colorLabelTop: #5a5a5a;

  /** input vars */
  --borderInput: inset 0 0 0 1px #e5e1db;
  --borderRadiusInput: 0px;
  --backgroundColorInput: #ffffff;
  --fontInput: normal normal normal 14px/20px Open Sans;
  --letterSpacingInput: 0px;
  --colorInput: #000000;

  /** input placeholder vars */
  --fontPlaceholder: normal normal normal 14px/20px Open Sans;
  --letterSpacingPlaceholder: 0px;
  --colorPlaceholder: #5a5a5a;

  /** Error vars */
  --colorError: #3d3d3d;

  /** Icon left spacing */
  &.iconLeft {
    --paddingLeftInput: 42px;
  }

  /** Default styles hover, focus, active */

  /** Hover state */
  .Input_inputWrapper:hover:not(:focus-within) {
    --borderInput: inset 0 0 0 1px #3d3d3d;
  }

  /** Focus and active state */
  &.isFocus,
  .Input_inputWrapper:focus-within {
    --backgroundColorInput: #ffffff;
    --borderInput: inset 0 0 0 1px #3d3d3d;
  }

  /** Default styles error */
  &.isError {
    /** input */
    .Input_inputWrapper,
    .Input_inputWrapper:hover,
    .Input_inputWrapper:focus-within {
      --borderInput: inset 0 0 0 1px ${FORM_FIELD_ERROR_BORDER_COLOR};
    }
  }

  /** Default styles disabled */
  &.isDisabled {
    /** labelTop */
    --colorLabelTop: #5a5a5a;

    /** input */
    --colorInput: #5a5a5a;
    --backgroundColorInput: #f5f2ed;
    --borderInput: inset 0 0 0 1px #e5e1db;

    /** input placeholder */
    --colorPlaceholder: #5a5a5a;

    /** Disable hover on disabled inputs */
    .Input_inputWrapper:hover {
      --borderInput: inset 0 0 0 1px #e5e1db;
    }
  }

  /** Browser autofill styles */
  .Input_inputWrapper input:-webkit-autofill,
  .Input_inputWrapper input:-webkit-autofill:hover,
  .Input_inputWrapper input:-webkit-autofill:focus,
  .Input_inputWrapper input:-webkit-autofill:active {
    -webkit-box-shadow:
      0 0 0 1px #e5e1db inset,
      0 0 0 1000px #ffffff inset;
    -webkit-text-fill-color: #000000;
    caret-color: #000000;
    transition: background-color 9999s ease-out 0s;
  }

  .Input_inputWrapper:hover input:-webkit-autofill {
    -webkit-box-shadow:
      0 0 0 1px #3d3d3d inset,
      0 0 0 1000px #ffffff inset;
  }

  .Input_inputWrapper:focus-within input:-webkit-autofill,
  &.isFocus .Input_inputWrapper input:-webkit-autofill {
    -webkit-box-shadow:
      0 0 0 1px #3d3d3d inset,
      0 0 0 1000px #ffffff inset;
  }
`;
