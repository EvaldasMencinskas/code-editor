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

    /* CodeMirror search panel checkbox styling */
    .cm-panel.cm-search input[type='checkbox'] {
      appearance: none;
      -webkit-appearance: none;
      width: 16px;
      height: 16px;
      background-color: #3c3c3c !important;
      border: 1px solid #5a5a5a !important;
      border-radius: 3px !important;
      cursor: pointer !important;
      position: relative !important;
      margin: 0 4px 0 0 !important;
    }

    /* Search panel button styling - maximum specificity */
    &&& .cm-button {
      background-color: #0e639c !important;
      border: none !important;
      border-radius: 4px !important;
      color: #ffffff !important;
      padding: 4px 12px !important;
      font-size: 13px !important;
      cursor: pointer !important;
      font-weight: 500 !important;
    }

    &&& .cm-button:hover {
      background-color: #1177bb !important;
    }

    &&& .cm-button:active {
      background-color: #0d5a8f !important;
    }

    &&& button.cm-button {
      background-color: #0e639c !important;
      color: #ffffff !important;
      border: none !important;
    }

    &&& button.cm-button:hover {
      background-color: #1177bb !important;
    }

    &&& button[name='prev'],
    &&& button[name='next'],
    &&& button[name='select'],
    &&& button[name='replace'],
    &&& button[name='replaceAll'] {
      background-color: #0e639c !important;
      color: #ffffff !important;
      border: none !important;
    }

    &&& button[name='prev']:hover,
    &&& button[name='next']:hover,
    &&& button[name='select']:hover,
    &&& button[name='replace']:hover,
    &&& button[name='replaceAll']:hover {
      background-color: #1177bb !important;
    }
  }

  .tooltip_container {
    position: absolute;
    top: 20%;
    left: 50%;
    transform: translateX(-50%);
    z-index: 1000;
    max-width: 500px;
    max-height: 60vh;
    overflow-y: auto;
    overflow-x: hidden;
    pointer-events: auto;
    scrollbar-width: thin;
    scrollbar-color: #4b5563 #1a1a1a;

    &.pinned {
      box-shadow: 0 0 0 2px #3b82f6;
      border-radius: 8px;
      padding: 4px;
    }

    /* Custom scrollbar for webkit browsers */
    &::-webkit-scrollbar {
      width: 8px;
    }

    &::-webkit-scrollbar-track {
      background: #1a1a1a;
      border-radius: 4px;
    }

    &::-webkit-scrollbar-thumb {
      background: #4b5563;
      border-radius: 4px;

      &:hover {
        background: #6b7280;
      }
    }
  }

  .tooltip_close {
    position: absolute;
    top: 8px;
    right: 8px;
    width: 24px;
    height: 24px;
    border: none;
    background: rgba(59, 130, 246, 0.2);
    color: #3b82f6;
    border-radius: 4px;
    cursor: pointer;
    display: flex;
    align-items: center;
    justify-content: center;
    font-size: 16px;
    line-height: 1;
    z-index: 10;
    transition: all 0.2s;

    &:hover {
      background: rgba(59, 130, 246, 0.3);
      color: #60a5fa;
    }

    &:active {
      background: rgba(59, 130, 246, 0.4);
    }
  }

  .tooltip {
    max-width: 500px;
    max-height: 200px;
    padding: 16px 20px;
    border-radius: 8px;
    background: #1a1a1a;
    border: 1px solid #3a3a3a;
    box-shadow: 0 20px 25px -5px rgba(0, 0, 0, 0.8);
    animation: tooltip-fade-in 0.2s ease;
    pointer-events: auto;
    word-wrap: break-word;
    overflow-wrap: break-word;
    word-break: break-word;
    overflow-y: auto;
    overflow-x: hidden;
    scrollbar-width: thin;
    scrollbar-color: #4b5563 #1a1a1a;
    position: relative;

    /* Custom scrollbar for webkit browsers */
    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background: #4b5563;
      border-radius: 3px;

      &:hover {
        background: #6b7280;
      }
    }

    /* Add padding when scrollable to avoid content touching scrollbar */
    &::-webkit-scrollbar {
      width: 8px;
    }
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
    word-wrap: break-word;
    overflow-wrap: break-word;
  }

  .tooltip_message {
    font-size: 13px;
    line-height: 1.6;
    color: #d1d5db;
    word-wrap: break-word;
    overflow-wrap: break-word;
  }

  .tooltip_lines {
    font-size: 11px;
    opacity: 0.8;
    font-style: italic;
    color: #9ca3af;
    word-wrap: break-word;
    overflow-wrap: break-word;
  }

  ${med.max.md} {
    .tooltip_container {
      max-width: 300px;
      max-height: 50vh;
    }

    .tooltip {
      max-width: 300px;
      max-height: 150px;
      font-size: 12px;
    }
  }

  ${med.max.sm} {
    .tooltip_container {
      max-width: 250px;
      max-height: 40vh;
    }

    .tooltip {
      max-width: 250px;
      max-height: 120px;
      padding: 10px 12px;
      font-size: 11px;
    }
  }
`;
