import { css } from 'styled-components';

export const CSSInputTextarea = css`
  --transition: 0.3s ease all;

  /** labelTop vars */
  --fontLabelTop: normal normal normal 14px/20px Open Sans;
  --letterSpacingLabelTop: 0px;
  --colorLabelTop: #6d6e71;

  /** textarea vars */
  --minHeightTextarea: unset;
  --maxHeightTextarea: unset;
  --paddingTopTextarea: 15px;
  --paddingRightTextarea: 15px;
  --paddingBottomTextarea: 15px;
  --paddingLeftTextarea: 15px;
  --borderRadiusTextarea: unset;
  --borderTextarea: inset 0 0 0 2px transparent;
  --backgroundColorTextarea: transparent;
  --fontTextarea: normal normal normal 14px/19px Open Sans;
  --letterSpacingTextarea: 0px;
  --colorTextarea: #000000;

  /** textarea placeholder vars */
  --topPlaceholder: 15px;
  --displayPlaceholder: flex;
  --fontPlaceholder: normal normal normal 14px/22px Open Sans;
  --letterSpacingPlaceholder: 0px;
  --colorPlaceholder: #6d6e71;

  /** Default styles */

  width: 100%;

  /** labelTop */
  .InputTextarea_labelTop {
    margin-bottom: 8px;

    font: var(--fontLabelTop);
    letter-spacing: var(--letterSpacingLabelTop);
    color: var(--colorLabelTop);
  }

  /** textarea */
  .InputTextarea_textareaWrapper {
    overflow: hidden;

    padding-right: 6px;

    background-color: var(--backgroundColorTextarea);
    border-radius: var(--borderRadiusTextarea);
    box-shadow: var(--borderTextarea);

    transition: var(--transition);
  }

  .InputTextarea_textareaWrapper_inner {
    position: relative;

    min-height: var(--minHeightTextarea);
    max-height: var(--maxHeightTextarea);

    transition: var(--transition);
  }

  .InputTextarea_textareaWrapper_inner {
    pre,
    textarea {
      word-break: break-all;
      height: 100%;
      width: 100%;

      padding: 0;
      padding-top: var(--paddingTopTextarea);
      padding-right: calc(var(--paddingRightTextarea) - 6px);
      padding-bottom: var(--paddingBottomTextarea);
      padding-left: var(--paddingLeftTextarea);

      font: var(--fontTextarea);
      letter-spacing: var(--letterSpacingTextarea);
      color: var(--colorTextarea);
    }
  }

  .InputTextarea_textareaWrapper_inner pre {
    opacity: 0;

    margin: 0;

    white-space: pre-wrap;
  }

  .InputTextarea_textareaWrapper_inner textarea {
    position: absolute;
    top: 0;
    left: 0;
    right: 0;
    bottom: 0;

    border: none;
    resize: none;
    background-color: transparent;

    :focus {
      outline: none;
    }

    ::-webkit-scrollbar {
      width: 4px;
    }

    ::-webkit-scrollbar-track {
      -webkit-backface-visibility: inherit;
      backface-visibility: inherit;
      margin: 15px 0;
      border-radius: 2px;
      background: transparent;
    }

    ::-webkit-scrollbar-thumb {
      border-radius: 2px;
      /* background: #5348b2; */
    }

    ::-webkit-scrollbar-thumb:hover {
      /* background: #3b2cb8; */
    }
  }

  /** textarea placeholder  */
  .InputTextarea_textareaWrapper_inner label {
    pointer-events: none;

    position: absolute;
    top: var(--topPlaceholder);
    left: var(--paddingLeftTextarea);

    width: calc(100% - var(--paddingLeftTextarea) * 2);

    display: var(--displayPlaceholder);
    align-items: center;

    font: var(--fontPlaceholder);
    letter-spacing: var(--letterSpacingPlaceholder);
    color: var(--colorPlaceholder);
  }

  .InputTextarea_textareaWrapper_inner
    textarea:not(:placeholder-shown)
    ~ label {
    --displayPlaceholder: none;
  }
  /** */

  /** Default styles disabled */
  &.isDisabled {
    cursor: not-allowed;

    .InputTextarea_textareaWrapper {
      pointer-events: none;
    }
  }
  /** */
`;

export const CSSInputTextareaHeight = css`
  &.minH-100 {
    --minHeightTextarea: 100px;
  }

  &.minH-150 {
    --minHeightTextarea: 150px;
  }

  &.maxH-100 {
    --maxHeightTextarea: 100px;
  }

  &.maxH-150 {
    --maxHeightTextarea: 150px;
  }

  &.maxH-200 {
    --maxHeightTextarea: 200px;
  }

  &.maxH-300 {
    --maxHeightTextarea: 300px;
  }
`;

export const CSSInputTextareaBorderRadius = css`
  &.br-7 {
    --borderRadiusTextarea: 7px;
  }
  &.br-0 {
    --borderRadiusTextarea: 0px;
  }
`;

export const CSSInputTextareaFloatingPlaceholder = css`
  /** Default styles */

  /** labelTop */

  /** textarea */

  /** textarea placeholder  */
  .InputTextarea_textareaWrapper_inner label {
    transition: var(--transition);

    background-color: var(--backgroundColorTextarea);
    box-shadow:
      2 0 0 0 var(--backgroundColorTextarea),
      -2 0 0 0 var(--backgroundColorTextarea);
  }

  .InputTextarea_textareaWrapper_inner pre {
    padding-top: calc(var(--paddingTopTextarea) + 10px);
  }

  .InputTextarea_textareaWrapper_inner textarea {
    top: 10px;
  }
  /** */

  /** Default styles focus */
  .InputTextarea_textareaWrapper:focus-within,
  .InputTextarea_textareaWrapper_inner
    textarea:not(:placeholder-shown)
    ~ label {
    /** input placeholder */
    --topPlaceholder: 6px;
    --displayPlaceholder: flex;
    --fontPlaceholder: normal normal normal 12px/20px Open Sans;
  }
  /** */
`;
