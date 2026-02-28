import { EditorView } from 'codemirror';
import { MutableRefObject, useEffect } from 'react';

interface UseLineSelectionParams {
  viewRef: React.RefObject<EditorView | null>;
  selectedLinesRef: MutableRefObject<
    { start: number; end: number } | null | undefined
  >;
  clickedLineStart: number | null;
  setClickedLineStart: (line: number | null) => void;
  onLineSelect?: (startLine: number, endLine: number) => void;
  language: string;
}

export const useLineSelection = ({
  viewRef,
  selectedLinesRef,
  clickedLineStart,
  setClickedLineStart,
  onLineSelect,
  language
}: UseLineSelectionParams) => {
  useEffect(() => {
    const view = viewRef.current;
    if (!view || !onLineSelect) return;

    const handleGutterClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Check if the click was on the gutter element
      if (!target.closest('.cm-gutterElement')) return;

      e.preventDefault();

      const pos = view.posAtCoords({ x: e.clientX, y: e.clientY });
      if (pos !== null) {
        const line = view.state.doc.lineAt(pos);
        const clickedLine = line.number;

        const currentSelected = selectedLinesRef.current;

        // If clicking the same line that's already selected (and it's a single line)
        if (
          currentSelected &&
          currentSelected.start === clickedLine &&
          currentSelected.end === clickedLine &&
          clickedLineStart === clickedLine
        ) {
          // Deselect
          setClickedLineStart(null);
          onLineSelect(0, 0);
        } else if (
          clickedLineStart !== null &&
          clickedLineStart !== clickedLine
        ) {
          // Range selection
          const startLine = Math.min(clickedLineStart, clickedLine);
          const endLine = Math.max(clickedLineStart, clickedLine);
          onLineSelect(startLine, endLine);
          setClickedLineStart(null);
        } else {
          // First click or new single line
          setClickedLineStart(clickedLine);
          onLineSelect(clickedLine, clickedLine);
        }
      }
    };

    view.dom.addEventListener('mousedown', handleGutterClick);

    return () => {
      view.dom.removeEventListener('mousedown', handleGutterClick);
    };
  }, [
    onLineSelect,
    clickedLineStart,
    language,
    viewRef,
    selectedLinesRef,
    setClickedLineStart
  ]);
};
