import styled from 'styled-components';

export const StyledFormAddAnnotation = styled.div`
  background: rgba(30, 41, 59, 0.5);
  backdrop-filter: blur(8px);
  border-radius: 16px;
  border: 1px solid #334155;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);
  padding: 24px;
  max-height: fit-content;

  .form_header {
    margin-bottom: 16px;
  }

  .form_title {
    font-size: 20px;
    font-weight: 600;
    color: #ffffff;
    display: flex;
    align-items: center;
    gap: 8px;
    margin: 0;
  }

  .title_icon {
    width: 20px;
    height: 20px;
    display: inline-flex;
    align-items: center;
    justify-content: center;

    svg {
      width: 20px;
      height: 20px;

      path,
      circle {
        stroke: #c084fc;
      }
    }
  }

  .collapsed_state {
    width: 100%;
  }

  .new_annotation_button_wrapper {
    width: 100%;
    position: relative;
    border-radius: 6px;
    background: linear-gradient(to right, #9333ea, #ec4899);
    box-shadow:
      0 4px 6px -1px rgba(0, 0, 0, 0.1),
      0 2px 4px -1px rgba(0, 0, 0, 0.06);
    transition: all 0.2s ease-in-out;

    &:hover {
      background: linear-gradient(to right, #7e22ce, #db2777);
      transform: translateY(-1px);
      box-shadow:
        0 10px 15px -3px rgba(0, 0, 0, 0.1),
        0 4px 6px -2px rgba(0, 0, 0, 0.05);
    }

    &:active {
      background: linear-gradient(to right, #6b21a8, #be185d);
      transform: translateY(0);
      box-shadow:
        0 4px 6px -1px rgba(0, 0, 0, 0.1),
        0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }

    button {
      width: 100%;
      background-color: transparent !important;
      border: none;
      box-shadow: none;
      color: #ffffff !important;
      font-weight: 500;
      display: flex;
      align-items: center;
      justify-content: center;
      gap: 8px;

      /* Force white color on all text and elements */
      * {
        color: #ffffff;
      }

      svg {
        width: 16px;
        height: 16px;

        path,
        circle,
        line {
          stroke: #ffffff;
        }
      }

      &:hover {
        background: transparent;
        box-shadow: none;
        color: #ffffff;
        transform: none;

        * {
          color: #ffffff;
        }

        svg {
          path,
          circle,
          line {
            stroke: #ffffff;
          }
        }
      }

      &:active {
        background: transparent;
        box-shadow: none;
        color: #ffffff;
        transform: none;
      }

      &:focus {
        outline: none;
        box-shadow: none;
        background: transparent;
      }
    }
  }

  .form_content {
    display: flex;
    flex-direction: column;
    gap: 16px;
    animation: form-slide-in 0.3s ease;
  }

  @keyframes form-slide-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .line_numbers_grid {
    display: grid;
    grid-template-columns: repeat(2, minmax(0, 1fr));
    gap: 12px;
  }

  .form_field {
    display: flex;
    flex-direction: column;
    gap: 0;
    margin-bottom: 0;

    /* Target reusable Input/InputTextarea wrapper containers */
    > div,
    ._Input,
    ._InputTextarea {
      width: 100%;

      /* Reset any default wrapper styles */
      background: transparent;
      border: none;
      box-shadow: none;
      padding: 0;
      margin: 0;

      input,
      textarea {
        /* Background & Border */
        background: rgba(15, 23, 42, 0.5);
        border: 1px solid #475569;
        border-radius: 6px;

        /* Typography */
        color: #ffffff;
        font-size: 14px;
        font-weight: 400;
        line-height: 24px;
        font-family: inherit;
        letter-spacing: 0;

        /* Box Model */
        width: 100%;
        height: 40px;
        padding: 8px 12px;
        margin: 0;

        /* Effects */
        box-shadow: 0 1px 2px rgba(0, 0, 0, 0.05);
        outline: none;
        transition: all 0.2s ease-in-out;

        /* Browser Resets */
        appearance: none;
        -webkit-appearance: none;

        /* Placeholder Styling */
        &::placeholder,
        &::-webkit-input-placeholder,
        &::-moz-placeholder,
        &:-ms-input-placeholder {
          color: #6b7280;
          opacity: 1;
          font-weight: 400;
        }

        /* Hover State */
        &:hover {
          background: rgba(15, 23, 42, 0.6);
          border-color: #64748b;
          box-shadow: 0 2px 4px rgba(0, 0, 0, 0.08);
          transition: all 0.2s ease-in-out;
        }

        /* Focus State */
        &:focus {
          background: rgba(15, 23, 42, 0.7);
          border-color: #8b5cf6;
          box-shadow:
            0 0 0 3px rgba(139, 92, 246, 0.2),
            0 2px 4px rgba(0, 0, 0, 0.08);
          outline: none;
          transition: all 0.2s ease-in-out;
        }

        /* Disabled State */
        &:disabled {
          opacity: 0.5;
          background: rgba(15, 23, 42, 0.3);
          border-color: #475569;
          color: #9ca3af;
          cursor: not-allowed;
          pointer-events: none;
        }
      }

      /* Number Input Specific */
      input[type='number'] {
        appearance: textfield;
        -moz-appearance: textfield;

        /* Remove number input spinners */
        &::-webkit-inner-spin-button,
        &::-webkit-outer-spin-button {
          -webkit-appearance: none;
          margin: 0;
          display: none;
        }
      }

      /* Textarea Specific */
      textarea {
        min-height: 80px;
        height: auto;
        resize: vertical;
        padding: 12px;

        /* Scrollbar Styling */
        &::-webkit-scrollbar {
          width: 8px;
        }

        &::-webkit-scrollbar-track {
          background: rgba(15, 23, 42, 0.3);
          border-radius: 4px;
        }

        &::-webkit-scrollbar-thumb {
          background: #475569;
          border-radius: 4px;

          &:hover {
            background: #64748b;
          }
        }
      }
    }
  }

  .field_label {
    color: #d1d5db;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
  }

  .type_selector {
    display: flex;
    gap: 4px;
    padding: 4px;
    background: rgba(15, 23, 42, 0.5);
    border: 1px solid #475569;
    border-radius: 6px;
  }

  .type_button {
    flex: 1;
    height: 36px;
    padding: 8px 12px;
    border: none;
    border-radius: 4px;
    background: transparent;
    color: #9ca3af;
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    cursor: pointer;
    transition: all 0.2s ease-in-out;
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 4px;
    outline: none;
    appearance: none;

    &:hover {
      background: rgba(148, 163, 184, 0.1);
      color: #d1d5db;
    }

    &:focus-visible {
      outline: 2px solid #60a5fa;
      outline-offset: 2px;
    }

    &:active {
      transform: scale(0.98);
    }

    &.active {
      color: #ffffff;
    }

    &.type_warning {
      &:hover:not(.active) {
        background: rgba(202, 138, 4, 0.1);
        color: #fbbf24;
      }

      &.active {
        background: #ca8a04;
        box-shadow: 0 2px 4px rgba(202, 138, 4, 0.3);

        &:hover {
          background: #a16207;
        }

        &:active {
          background: #854d0e;
        }
      }
    }

    &.type_error {
      &:hover:not(.active) {
        background: rgba(220, 38, 38, 0.1);
        color: #f87171;
      }

      &.active {
        background: #dc2626;
        box-shadow: 0 2px 4px rgba(220, 38, 38, 0.3);

        &:hover {
          background: #b91c1c;
        }

        &:active {
          background: #991b1b;
        }
      }
    }

    svg {
      width: 12px;
      height: 12px;
      flex-shrink: 0;
    }
  }

  .type_icon {
    font-size: 12px;
    flex-shrink: 0;
  }

  .form_actions {
    display: flex;
    gap: 8px;
    align-items: center;
  }

  /* Submit Button Wrapper */
  .submit_button_wrapper {
    flex: 1;
    position: relative;
    border-radius: 6px;
    background: linear-gradient(to right, #9333ea, #ec4899);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    transition: all 0.2s ease-in-out;

    &:hover {
      background: linear-gradient(to right, #7e22ce, #db2777);
      transform: translateY(-1px);
      box-shadow: 0 4px 8px rgba(0, 0, 0, 0.15);
    }

    &:active {
      background: linear-gradient(to right, #6b21a8, #be185d);
      transform: translateY(0);
      box-shadow: 0 2px 4px rgba(0, 0, 0, 0.1);
    }

    button {
      width: 100%;
      height: 40px;
      background: transparent !important;
      border: none !important;
      box-shadow: none !important;
      color: #ffffff !important;
      font-weight: 500;
      font-size: 14px;
      display: flex;
      align-items: center;
      justify-content: center;

      /* Force white color on all child elements */
      * {
        color: #ffffff !important;
      }

      svg {
        path,
        circle,
        line {
          stroke: #ffffff !important;
        }
      }

      &:hover,
      &:active,
      &:focus {
        background: transparent !important;
        box-shadow: none !important;
        color: #ffffff !important;
        transform: none !important;

        * {
          color: #ffffff !important;
        }

        svg {
          path,
          circle,
          line {
            stroke: #ffffff !important;
          }
        }
      }

      &:disabled {
        opacity: 0.5;
        cursor: not-allowed;
        pointer-events: none;
      }
    }
  }

  /* Cancel Button Wrapper */
  .cancel_button_wrapper {
    flex-shrink: 0;
    width: 40px;
    height: 40px;
    border-radius: 6px;
    border: 1px solid #475569;
    background: transparent;
    transition: all 0.2s ease-in-out;

    &:hover {
      background: #334155;
      border-color: #64748b;
    }

    &:active {
      background: #1e293b;
      transform: scale(0.95);
    }

    button {
      width: 100%;
      height: 100%;
      background: transparent;
      border: none;
      box-shadow: none;
      color: #d1d5db;
      padding: 10px;
      display: flex;
      align-items: center;
      justify-content: center;

      &:hover {
        background: transparent;
        box-shadow: none;
        color: #ffffff;
      }

      &:active,
      &:focus {
        background: transparent;
        box-shadow: none;
      }

      svg {
        width: 16px;
        height: 16px;
        flex-shrink: 0;

        path,
        circle,
        line {
          stroke: currentColor;
        }
      }
    }
  }
`;
