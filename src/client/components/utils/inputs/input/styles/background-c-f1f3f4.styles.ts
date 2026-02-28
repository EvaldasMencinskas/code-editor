import { css } from 'styled-components';

export const CSSBackgroundCf1f3f4 = css`
  /** CSS Variables */
  --transition: all 0.2s ease-in-out;
  --borderInput: none;
  --backgroundColorInput: transparent;
  --fontLabelTop: normal normal 500 14px/20px inherit;
  --letterSpacingLabelTop: 0px;
  --colorLabelTop: #d1d5db;
  --fontInput: normal normal 400 14px/20px inherit;
  --letterSpacingInput: 0px;
  --colorInput: #ffffff;
  --fontPlaceholder: normal normal 400 14px/20px inherit;
  --letterSpacingPlaceholder: 0px;
  --colorPlaceholder: #6b7280;

  /** Base styles */
  && .Input_inputWrapper {
    background: rgba(15, 23, 42, 0.5);
    border: 1px solid #475569;
    border-radius: 6px;
    box-shadow: none;
    transition: var(--transition);
  }

  && .Input_inputWrapper input {
    background: transparent;
    border: none;
    box-shadow: none;
    color: var(--colorInput);
    font: var(--fontInput);
    letter-spacing: var(--letterSpacingInput);
    appearance: none;
    -webkit-appearance: none;
  }

  /** Number input - remove spinners */
  && .Input_inputWrapper input[type='number'] {
    appearance: textfield;
    -moz-appearance: textfield;
  }

  && .Input_inputWrapper input[type='number']::-webkit-inner-spin-button,
  && .Input_inputWrapper input[type='number']::-webkit-outer-spin-button {
    -webkit-appearance: none;
    margin: 0;
    display: none;
  }

  /** Hover state */
  && .Input_inputWrapper:hover {
    background: rgba(15, 23, 42, 0.6);
    border-color: #64748b;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1);
  }

  /** Focus/Active state */
  &&.isFocus .Input_inputWrapper,
  && .Input_inputWrapper:focus-within,
  && .Input_inputWrapper:active {
    background: rgba(15, 23, 42, 0.7);
    border-color: #8b5cf6;
    box-shadow:
      0 0 0 3px rgba(139, 92, 246, 0.2),
      0 2px 4px 0 rgba(0, 0, 0, 0.05);
  }

  /** Error state */
  &&.isError .Input_inputWrapper {
    border-color: #ef4444;
    box-shadow: 0 0 0 1px rgba(239, 68, 68, 0.1);
  }

  &&.isError .Input_inputWrapper:focus-within {
    border-color: #ef4444;
    box-shadow:
      0 0 0 3px rgba(239, 68, 68, 0.2),
      0 2px 4px 0 rgba(0, 0, 0, 0.08);
  }

  /** Disabled state */
  &&.isDisabled {
    --colorLabelTop: #9ca3af;
  }

  &&.isDisabled .Input_inputWrapper {
    opacity: 0.5;
    background: rgba(15, 23, 42, 0.3);
    border-color: #475569;
    --colorInput: #9ca3af;
    cursor: not-allowed;
    pointer-events: none;
  }

  &&.isDisabled .Input_inputWrapper input {
    cursor: not-allowed;
  }
`;
