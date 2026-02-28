import { css } from 'styled-components';

export const CSSBackgroundC0F172A = css`
  /** CSS Variables */
  --transition: all 0.2s ease-in-out;
  --borderTextarea: none;
  --backgroundColorTextarea: transparent;
  --paddingTopTextarea: 15px;
  --paddingRightTextarea: 15px;
  --paddingBottomTextarea: 15px;
  --paddingLeftTextarea: 15px;
  --fontLabelTop: normal normal 500 14px/20px inherit;
  --letterSpacingLabelTop: 0px;
  --colorLabelTop: #d1d5db;
  --fontTextarea: normal normal 400 14px/20px inherit;
  --letterSpacingTextarea: 0px;
  --colorTextarea: #ffffff;
  --fontPlaceholder: normal normal 400 14px/20px inherit;
  --letterSpacingPlaceholder: 0px;
  --colorPlaceholder: #6b7280;

  /** Base styles - outer wrapper */
  && .InputTextarea_textareaWrapper {
    background: rgba(15, 23, 42, 0.5);
    border: 1px solid #475569;
    border-radius: 6px;
    box-shadow: none;
    transition: var(--transition);
    padding-right: 6px;
    overflow: hidden;
  }

  /** Inner wrapper - should be invisible */
  && .InputTextarea_textareaWrapper_inner {
    background: transparent;
    border: none;
    box-shadow: none;
    width: 100%;
    overflow: visible;
  }

  && .InputTextarea_textareaWrapper_inner pre,
  && .InputTextarea_textareaWrapper_inner textarea {
    background: transparent;
    border: none;
    box-shadow: none;
  }

  && .InputTextarea_textareaWrapper textarea {
    color: var(--colorTextarea);
    font: var(--fontTextarea);
    letter-spacing: var(--letterSpacingTextarea);
    resize: vertical;
    font-family: inherit;
  }

  /** Scrollbar styling */
  && .InputTextarea_textareaWrapper textarea::-webkit-scrollbar {
    width: 8px;
  }

  && .InputTextarea_textareaWrapper textarea::-webkit-scrollbar-track {
    background: rgba(15, 23, 42, 0.3);
    border-radius: 4px;
  }

  && .InputTextarea_textareaWrapper textarea::-webkit-scrollbar-thumb {
    background: #475569;
    border-radius: 4px;
  }

  && .InputTextarea_textareaWrapper textarea::-webkit-scrollbar-thumb:hover {
    background: #64748b;
  }

  /** Hover state */
  && .InputTextarea_textareaWrapper:hover {
    background: rgba(15, 23, 42, 0.6);
    border-color: #64748b;
    box-shadow: 0 2px 4px 0 rgba(0, 0, 0, 0.1);
  }

  /** Focus state */
  && .InputTextarea_textareaWrapper:focus-within {
    background: rgba(15, 23, 42, 0.7);
    border-color: #8b5cf6;
    box-shadow:
      0 0 0 3px rgba(139, 92, 246, 0.2),
      0 2px 4px 0 rgba(0, 0, 0, 0.05);
  }

  /** Error state */
  &&.isError .InputTextarea_textareaWrapper {
    border-color: #ef4444;
  }

  &&.isError .InputTextarea_textareaWrapper:focus-within {
    border-color: #ef4444;
  }

  /** Disabled state */
  &&.isDisabled {
    --colorLabelTop: #9ca3af;
  }

  &&.isDisabled .InputTextarea_textareaWrapper {
    opacity: 0.5;
    background: rgba(15, 23, 42, 0.3);
    border-color: #475569;
    --colorTextarea: #9ca3af;
    cursor: not-allowed;
    pointer-events: none;
  }

  &&.isDisabled .InputTextarea_textareaWrapper textarea {
    cursor: not-allowed;
  }
`;
