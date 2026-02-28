import { basicSetup, EditorView } from 'codemirror';
import { EditorState, StateField } from '@codemirror/state';
import { placeholder } from '@codemirror/view';
import { CodeEditorProps } from '@gTypes/client/code-editor';
import React, { useEffect, useRef, useState } from 'react';

import { editorTheme, getGutterMarkers, getLanguageExtension } from './helpers';
import { useEditorValueSync, useLineSelection, useTooltipHover } from './hooks';
import { StyledCodeEditor } from './styles';

export const CodeEditor = ({
  value,
  onChange,
  language = 'javascript',
  annotations = [],
  className = '',
  height = '400px',
  onLineSelect,
  selectedLines
}: CodeEditorProps) => {
  const editorRef = useRef<HTMLDivElement>(null);
  const viewRef = useRef<EditorView | null>(null);
  const [hoveredAnnotations, setHoveredAnnotations] = useState<any[]>([]);
  const [pinnedAnnotations, setPinnedAnnotations] = useState<any[]>([]);
  const [clickedLineStart, setClickedLineStart] = useState<number | null>(null);

  // Use refs to store current values for use in closures
  const annotationsRef = useRef(annotations);
  const selectedLinesRef = useRef(selectedLines);

  // Update refs when props change
  useEffect(() => {
    annotationsRef.current = annotations;
  }, [annotations]);

  useEffect(() => {
    selectedLinesRef.current = selectedLines;
  }, [selectedLines]);

  // Initialize CodeMirror editor
  useEffect(() => {
    if (!editorRef.current) return;

    // Create state field for annotations
    const annotationField = StateField.define({
      create(state) {
        return getGutterMarkers({
          state,
          annotations: annotationsRef.current,
          selectedLines: selectedLinesRef.current || null
        });
      },
      update(_decorations, tr) {
        return getGutterMarkers({
          state: tr.state,
          annotations: annotationsRef.current,
          selectedLines: selectedLinesRef.current || null
        });
      },
      provide: (f) => EditorView.decorations.from(f)
    });

    const startState = EditorState.create({
      doc: value,
      extensions: [
        basicSetup,
        getLanguageExtension(language),
        annotationField,
        EditorView.updateListener.of((update) => {
          if (update.docChanged && onChange) {
            onChange(update.state.doc.toString());
          }
        }),
        editorTheme,
        EditorView.lineWrapping,
        placeholder('Pradėkite rašyti kodą...')
      ]
    });

    const view = new EditorView({
      state: startState,
      parent: editorRef.current
    });

    viewRef.current = view;

    return () => {
      view.destroy();
      viewRef.current = null;
    };
  }, [language, onChange, value]);

  // Update decorations when annotations or selectedLines change
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;

    // Force a state update to recalculate decorations
    view.dispatch({
      effects: []
    });
  }, [annotations, selectedLines]);

  // Use custom hooks
  useTooltipHover({
    viewRef,
    annotationsRef,
    setHoveredAnnotations,
    setPinnedAnnotations,
    language
  });

  useLineSelection({
    viewRef,
    selectedLinesRef,
    clickedLineStart,
    setClickedLineStart,
    onLineSelect,
    language
  });

  useEditorValueSync({ viewRef, value });

  // Close pinned tooltip on Escape or click outside
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setPinnedAnnotations([]);
      }
    };

    const handleClickOutside = (e: MouseEvent) => {
      const target = e.target as HTMLElement;
      const isTooltip = target.closest('.tooltip_container');
      const isGutter = target.closest('.cm-gutters');

      if (!isTooltip && !isGutter) {
        setPinnedAnnotations([]);
      }
    };

    document.addEventListener('keydown', handleKeyDown);
    document.addEventListener('mousedown', handleClickOutside);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, []);

  // Show pinned or hovered annotations
  const displayedAnnotations =
    pinnedAnnotations.length > 0 ? pinnedAnnotations : hoveredAnnotations;

  return (
    <StyledCodeEditor className={className} $height={height}>
      <div className="codemirror_wrapper" ref={editorRef} />
      {displayedAnnotations.length > 0 && (
        <div
          className={`tooltip_container ${pinnedAnnotations.length > 0 ? 'pinned' : ''}`}
        >
          {pinnedAnnotations.length > 0 && (
            <button
              className="tooltip_close"
              onClick={() => setPinnedAnnotations([])}
              aria-label="Close tooltip"
            >
              ✕
            </button>
          )}
          {displayedAnnotations.map((annotation, index) => (
            <div
              key={annotation.id || index}
              className={`tooltip tooltip_${annotation.type}`}
              style={{
                marginBottom:
                  index < displayedAnnotations.length - 1 ? '8px' : '0'
              }}
            >
              {annotation.title && (
                <div className="tooltip_title">{annotation.title}</div>
              )}
              <div className="tooltip_message">{annotation.message}</div>
              <div className="tooltip_lines">
                Lines {annotation.startLine}
                {annotation.endLine !== annotation.startLine &&
                  `-${annotation.endLine}`}
              </div>
            </div>
          ))}
        </div>
      )}
    </StyledCodeEditor>
  );
};
