import { EditorView } from 'codemirror';

export const editorTheme = EditorView.theme({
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
  }
});
