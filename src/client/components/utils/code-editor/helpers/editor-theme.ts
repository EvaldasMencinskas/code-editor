import { EditorView } from 'codemirror';

export const editorTheme = EditorView.theme(
  {
    '&': {
      height: '100%',
      fontSize: '14px',
      fontFamily: "'Fira Code', 'Consolas', 'Monaco', 'Courier New', monospace",
      backgroundColor: '#1e1e1e',
      color: '#d4d4d4'
    },
    '.cm-content': {
      padding: '10px 0',
      caretColor: '#ffffff',
      backgroundColor: '#1e1e1e',
      color: '#d4d4d4'
    },
    '.cm-line': {
      padding: '0 12px',
      color: '#d4d4d4'
    },
    '.cm-selectionBackground, ::selection': {
      backgroundColor: '#3a6ea5 !important',
      color: '#ffffff !important'
    },
    '.cm-focused .cm-selectionBackground': {
      backgroundColor: '#3a6ea5 !important',
      color: '#ffffff !important'
    },
    '&.cm-focused .cm-selectionMatch': {
      backgroundColor: '#3a6ea5 !important'
    },
    '.cm-content ::selection': {
      backgroundColor: '#3a6ea5 !important',
      color: '#ffffff !important'
    },
    '.cm-activeLine': {
      backgroundColor: 'transparent !important'
    },
    '.cm-activeLineGutter': {
      backgroundColor: 'transparent !important'
    },
    '.cm-gutters': {
      backgroundColor: '#252526',
      color: '#858585',
      border: 'none',
      cursor: 'pointer',
      paddingRight: '4px'
    },
    '.cm-lineNumbers .cm-gutterElement': {
      padding: '0 8px 0 4px',
      minWidth: '40px',
      color: '#858585',
      position: 'relative'
    },
    '.cm-line.line_selected': {
      backgroundColor: 'rgba(59, 130, 246, 0.15)'
    },
    '.cm-line[data-line-selected="true"]': {
      position: 'relative'
    },
    '.cm-line[data-line-selected="true"]::before': {
      content: '""',
      position: 'absolute',
      left: '-1000px',
      width: '1000px',
      height: '100%',
      backgroundColor: 'rgba(59, 130, 246, 0.4)',
      pointerEvents: 'none'
    },
    '&.cm-focused': {
      outline: 'none'
    },
    '.cm-scroller': {
      overflow: 'auto',
      fontFamily: "'Fira Code', 'Consolas', 'Monaco', 'Courier New', monospace",
      backgroundColor: '#1e1e1e'
    },
    '.cm-cursor': {
      borderLeftColor: '#ffffff'
    },
    '.cm-placeholder': {
      color: '#6b7280',
      fontStyle: 'italic'
    },
    // Search panel dark theme
    '.cm-panel': {
      backgroundColor: '#252526',
      border: '1px solid #3a3a3a',
      borderTop: 'none',
      color: '#d4d4d4'
    },
    '.cm-panel.cm-search': {
      padding: '8px',
      backgroundColor: '#1e1e1e',
      borderTop: '1px solid #3a3a3a'
    },
    '.cm-textfield': {
      backgroundColor: '#3c3c3c',
      border: '1px solid #5a5a5a',
      borderRadius: '4px',
      color: '#d4d4d4',
      padding: '4px 8px',
      fontSize: '13px'
    },
    '.cm-textfield:focus': {
      outline: 'none',
      border: '1px solid #007acc',
      backgroundColor: '#2d2d30'
    },
    // All possible button selectors
    '.cm-button, .cm-search .cm-button, button.cm-button': {
      backgroundColor: '#0e639c !important',
      border: 'none !important',
      borderRadius: '4px',
      color: '#ffffff !important',
      padding: '4px 12px',
      fontSize: '13px',
      cursor: 'pointer',
      fontWeight: '500'
    },
    '.cm-button:hover, .cm-search .cm-button:hover, button.cm-button:hover': {
      backgroundColor: '#1177bb !important'
    },
    '.cm-button:active, .cm-search .cm-button:active, button.cm-button:active':
      {
        backgroundColor: '#0d5a8f !important'
      },
    // Target all buttons in search panel with highest specificity
    '.cm-panel.cm-search button:not([name="close"])': {
      backgroundColor: '#0e639c !important',
      color: '#ffffff !important',
      border: 'none !important',
      borderRadius: '4px !important',
      padding: '4px 12px !important',
      fontSize: '13px !important'
    },
    '.cm-panel.cm-search button:not([name="close"]):hover': {
      backgroundColor: '#1177bb !important'
    },
    '.cm-panel.cm-search button:not([name="close"]):active': {
      backgroundColor: '#0d5a8f !important'
    },
    // Close button (X icon) - override
    '.cm-panel.cm-search button[name="close"]': {
      backgroundColor: 'transparent !important',
      color: '#cccccc !important',
      border: 'none !important',
      fontSize: '18px',
      padding: '2px 6px',
      cursor: 'pointer',
      borderRadius: '4px'
    },
    '.cm-panel.cm-search button[name="close"]:hover': {
      backgroundColor: '#3a3a3a !important',
      color: '#ffffff !important'
    },
    // Close button (X icon)
    'button[name="close"]': {
      backgroundColor: 'transparent !important',
      color: '#cccccc !important',
      border: 'none !important',
      fontSize: '18px',
      padding: '2px 6px',
      cursor: 'pointer',
      borderRadius: '4px'
    },
    'button[name="close"]:hover': {
      backgroundColor: '#3a3a3a !important',
      color: '#ffffff !important'
    },
    '.cm-panel label': {
      color: '#cccccc',
      fontSize: '13px'
    },
    '.cm-search input[type="checkbox"]': {
      accentColor: '#007acc',
      width: '16px',
      height: '16px',
      cursor: 'pointer'
    },
    '.cm-completionIcon': {
      color: '#d4d4d4'
    }
  },
  { dark: true }
);
