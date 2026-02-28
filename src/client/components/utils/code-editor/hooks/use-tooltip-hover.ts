import { EditorView } from 'codemirror';
import { useEffect } from 'react';

interface UseTooltipHoverParams {
  viewRef: React.RefObject<EditorView | null>;
  annotationsRef: React.RefObject<any[]>;
  setHoveredAnnotations: (annotations: any[]) => void;
  language: string;
}

export const useTooltipHover = ({
  viewRef,
  annotationsRef,
  setHoveredAnnotations,
  language
}: UseTooltipHoverParams) => {
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;

    const handleMouseMove = (e: MouseEvent) => {
      const target = e.target as HTMLElement;

      // Only show tooltip when hovering over the gutter
      const isOverGutter = target.closest('.cm-gutters') !== null;

      if (isOverGutter) {
        const pos = view.posAtCoords({ x: e.clientX, y: e.clientY });
        if (pos !== null) {
          const line = view.state.doc.lineAt(pos);
          const lineNum = line.number;

          // Find all annotations on this line
          const annotationsOnLine = (annotationsRef.current || []).filter(
            (ann) => lineNum >= ann.startLine && lineNum <= ann.endLine
          );

          setHoveredAnnotations(annotationsOnLine);
        }
      } else {
        setHoveredAnnotations([]);
      }
    };

    const handleMouseLeave = () => {
      setHoveredAnnotations([]);
    };

    view.dom.addEventListener('mousemove', handleMouseMove);
    view.dom.addEventListener('mouseleave', handleMouseLeave);

    return () => {
      view.dom.removeEventListener('mousemove', handleMouseMove);
      view.dom.removeEventListener('mouseleave', handleMouseLeave);
    };
  }, [language, viewRef, annotationsRef, setHoveredAnnotations]);
};
