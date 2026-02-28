import { med } from '@gUtils/client/breakpoint';
import styled from 'styled-components';

interface StyledCodeEditorProps {
  $height: string;
}

export const StyledCodeEditor = styled.div<StyledCodeEditorProps>`
  position: relative;
  width: 100%;
  height: ${(props) => props.$height};
  border: 1px solid #1f2937;
  border-radius: 8px;
  overflow: hidden;
  background: #1e1e1e;
  font-family: 'Courier New', Courier, monospace;
  font-size: 14px;

  .codemirror_wrapper {
    width: 100%;
    height: 100%;

    .cm-editor {
      height: 100%;
      background: #1e1e1e;
    }

    .cm-scroller {
      overflow: auto;
    }

    /* Text selection highlighting */
    .cm-selectionBackground {
      background-color: #3a6ea5 !important;
    }

    .cm-content ::selection {
      background-color: #3a6ea5 !important;
      color: #ffffff !important;
    }

    .cm-line ::selection {
      background-color: #3a6ea5 !important;
      color: #ffffff !important;
    }

    .cm-line.line_error {
      border-left: 3px solid #ef4444;
      padding-left: 9px;
    }

    .cm-line.line_warning {
      border-left: 3px solid #eab308;
      padding-left: 9px;
    }

    /* Line with both error and warning - dual color border */
    .cm-line.line_error_warning {
      border-left: 3px solid #ef4444;
      border-image: linear-gradient(
          to bottom,
          #ef4444 0%,
          #ef4444 50%,
          #eab308 50%,
          #eab308 100%
        )
        1;
      padding-left: 9px;
    }

    .cm-line.line_selected {
      background-color: rgba(59, 130, 246, 0.2);
      border-left: 3px solid #3b82f6;
      padding-left: 9px;
    }

    /* When a line is selected, override annotation border with blue */
    .cm-line.line_error.line_selected,
    .cm-line.line_warning.line_selected,
    .cm-line.line_error_warning.line_selected {
      background-color: rgba(59, 130, 246, 0.2);
      border-left: 3px solid #3b82f6;
      border-image: none;
    }

    /* Highlight line numbers for selected lines */
    .cm-gutterElement:has(+ .cm-line.line_selected) {
      background-color: rgba(59, 130, 246, 0.3) !important;
      color: #93c5fd !important;
      font-weight: 600;
    }
  }

  .tooltip_container {
    position: absolute;
    top: 20%;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    max-width: 500px;
    pointer-events: none;
  }

  .tooltip {
    max-width: 500px;
    padding: 16px 20px;
    border-radius: 8px;
    background: #1a1a1a;
    border: 1px solid #3a3a3a;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.8);
    animation: tooltip-fade-in 0.2s ease;
    pointer-events: none;
  }

  @keyframes tooltip-fade-in {
    from {
      opacity: 0;
      transform: translateY(-10px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }

  .tooltip_error {
    border-left: 4px solid #ef4444;
  }

  .tooltip_warning {
    border-left: 4px solid #eab308;
  }

  .tooltip_title {
    font-weight: 600;
    font-size: 14px;
    margin-bottom: 6px;
    color: #ffffff;
  }

  .tooltip_message {
    font-size: 13px;
    line-height: 1.6;
    color: #d1d5db;
  }

  .tooltip_lines {
    font-size: 11px;
    opacity: 0.8;
    font-style: italic;
    color: #9ca3af;
  }

  ${med.max.md} {
    .tooltip {
      max-width: 300px;
      font-size: 12px;
    }
  }

  ${med.max.sm} {
    .tooltip {
      max-width: 250px;
      padding: 10px 12px;
      font-size: 11px;
    }
  }
`;
