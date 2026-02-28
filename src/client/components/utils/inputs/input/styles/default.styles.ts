import { css } from 'styled-components';

export const CSSInput = css`
  --transition: 0.3s ease all;

  /** labelTop vars */
  --fontLabelTop: normal normal normal 14px/20px Open Sans;
  --letterSpacingLabelTop: 0px;
  --colorLabelTop: #6d6e71;

  /** input vars */
  --heightInput: unset;
  --paddingTopInput: 0px;
  --paddingRightInput: 15px;
  --paddingBottomInput: 0px;
  --paddingLeftInput: 15px;
  --borderRadiusInput: unset;
  --borderInput: inset 0 0 0 1px #e0e0e0;
  --backgroundColorInput: #f1f3f4;
  --fontInput: normal normal 600 14px/19px Open Sans;
  --letterSpacingInput: 0px;
  --colorInput: #000000;

  /** input placeholder vars */
  --topPlaceholder: 0px;
  --heightPlaceholder: 100%;
  --displayPlaceholder: flex;
  --fontPlaceholder: normal normal normal 14px/19px Open Sans;
  --letterSpacingPlaceholder: 0px;
  --colorPlaceholder: #6d6e71;

  width: 100%;

  /** Default styles */

  /** labelTop */
  .Input_labelTop {
    margin-bottom: 8px;

    font: var(--fontLabelTop);
    letter-spacing: var(--letterSpacingLabelTop);
    color: var(--colorLabelTop);
  }

  /** input */
  .Input_inputWrapper {
    position: relative;

    height: var(--heightInput);

    box-shadow: var(--borderInput);

    border-radius: var(--borderRadiusInput);
    background-color: var(--backgroundColorInput);

    transition: var(--transition);
  }

  .Input_inputWrapper input {
    height: 100%;

    padding: var(--paddingTopInput) var(--paddingRightInput)
      var(--paddingBottomInput) var(--paddingLeftInput);

    border-radius: var(--borderRadiusInput);

    font: var(--fontInput);
    letter-spacing: var(--letterSpacingInput);
    color: var(--colorInput);
  }

  .Input_inputWrapper input::after {
    content: '%';
    position: absolute;
    top: 0;
    background-color: red;
  }

  .Input_inputWrapper input[type='password'] {
    /* --fontInput: normal normal 600 25px/19px Open Sans; */
    --letterSpacingInput: 2px;
  }

  /* Hide native search input clear button */
  .Input_inputWrapper input[type='search']::-webkit-search-cancel-button,
  .Input_inputWrapper input[type='search']::-webkit-search-decoration {
    -webkit-appearance: none;
    appearance: none;
  }

  .Input_inputWrapper input[type='search']::-ms-clear {
    display: none;
  }

  /** input placeholder */
  .Input_inputWrapper label {
    pointer-events: none;

    position: absolute;
    top: var(--topPlaceholder);
    left: var(--paddingLeftInput);
    right: var(--paddingRightInput);

    width: auto;
    height: var(--heightPlaceholder);

    display: var(--displayPlaceholder);
    align-items: center;

    font: var(--fontPlaceholder);
    letter-spacing: var(--letterSpacingPlaceholder);
    color: var(--colorPlaceholder);

    overflow: hidden;
    text-overflow: ellipsis;
    white-space: nowrap;
  }

  .Input_inputWrapper input:not(:placeholder-shown) ~ label {
    --displayPlaceholder: none;
  }
  /**  */

  .Input_tooltip_container {
    width: 20px;
    height: 20px;
    margin-left: 4px;

    .SVGIcon_colorFill {
      fill: #000000;
    }
  }

  /** Default styles disabled */
  &.isDisabled {
    cursor: not-allowed;

    .Input_inputWrapper {
      pointer-events: none;
    }
  }
  /**  */
`;

export const CSSInputHeight = css`
  &.h-50 {
    --heightInput: 50px;
  }
  &.h-49 {
    --heightInput: 49px;
  }

  &.h-40 {
    --heightInput: 40px;
  }

  &.h-36 {
    --heightInput: 36px;
  }
`;

export const CSSInputBorderRadius = css`
  &.br-0 {
    --borderRadiusInput: 0px;
  }

  &.br-7 {
    --borderRadiusInput: 7px;
  }
`;

export const CSSInputFloatingPlaceholder = css`
  &.h-50 {
    /** Default styles */

    /** labelTop */

    /** input */
    --paddingTopInput: 25px;
    --paddingBottomInput: 6px;
    --fontInput: normal normal 600 14px/20px Open Sans;

    /** input placeholder */
    .Input_inputWrapper label {
      transition: var(--transition);
    }
    /** */

    /** Default styles focus */
    .Input_inputWrapper:focus-within,
    .Input_inputWrapper input:not(:placeholder-shown) ~ label {
      /** input placeholder */
      --topPlaceholder: 6px;
      --heightPlaceholder: 17px;
      --displayPlaceholder: flex;
      --fontPlaceholder: normal normal normal 12px/20px Open Sans;
    }
    /** */
  }

  &.h-40 {
    /*  */
  }
`;

export const CSSInputIconLeft = css`
  /** Default styles */

  /** input */
  --paddingLeftInput: 37px;

  .Input_inputWrapper_iconLeft {
    pointer-events: none;

    position: absolute;
    top: 0;
    left: 10px;

    height: 100%;

    display: flex;
    align-items: center;
    justify-content: center;

    > div {
      overflow: hidden;

      display: flex;

      transition: var(--transition);
    }
  }

  &.onClickLeftIcon {
    .Input_inputWrapper_iconLeft {
      > div {
        pointer-events: all;
      }
    }
  }
`;

export const CSSInputIconRight = css`
  /** Default styles */

  /** input */
  --paddingRightInput: 48px;

  .Input_inputWrapper_iconRight {
    pointer-events: none;

    position: absolute;
    top: 0;
    right: 10px;

    height: 100%;

    display: flex;
    align-items: center;
    justify-content: center;

    > div {
      pointer-events: all;

      cursor: pointer;
      overflow: hidden;

      display: flex;

      border-radius: 50%;

      transition: var(--transition);
    }
  }

  /** Default styles hover */
  :not(.customIconRight) .Input_inputWrapper_iconRight > div:hover {
    background-color: #f2f4f4;
  }
`;
