import { Decoration, DecorationSet } from '@codemirror/view';
import { EditorState } from '@codemirror/state';

interface GetGutterMarkersParams {
  state: EditorState;
  annotations: any[];
  selectedLines: { start: number; end: number } | null;
}

export const getGutterMarkers = ({
  state,
  annotations,
  selectedLines
}: GetGutterMarkersParams): DecorationSet => {
  const markers: any[] = [];
  const doc = state.doc;
  const annotationsByLine = new Map<number, any[]>();

  // Group annotations by line
  annotations.forEach((annotation) => {
    const lineStart = Math.max(1, annotation.startLine);
    const lineEnd = Math.min(doc.lines, annotation.endLine);

    for (let lineNum = lineStart; lineNum <= lineEnd; lineNum++) {
      if (!annotationsByLine.has(lineNum)) {
        annotationsByLine.set(lineNum, []);
      }
      annotationsByLine.get(lineNum)!.push(annotation);
    }
  });

  // Create markers for each line with annotations
  annotationsByLine.forEach((lineAnnotations, lineNum) => {
    const line = doc.line(lineNum);

    // Check if line has both error and warning
    const hasError = lineAnnotations.some((ann) => ann.type === 'error');
    const hasWarning = lineAnnotations.some((ann) => ann.type === 'warning');

    let lineClass = '';
    if (hasError && hasWarning) {
      lineClass = 'line_error_warning';
    } else if (hasError) {
      lineClass = 'line_error';
    } else if (hasWarning) {
      lineClass = 'line_warning';
    }

    // Check if this line is also selected
    const isSelected =
      selectedLines &&
      lineNum >= selectedLines.start &&
      lineNum <= selectedLines.end;

    // Combine classes if line is both annotated and selected
    const combinedClass = isSelected ? `${lineClass} line_selected` : lineClass;

    // Add line highlight with colored border
    markers.push(
      Decoration.line({
        attributes: {
          class: combinedClass,
          ...(isSelected && { 'data-line-selected': 'true' })
        }
      }).range(line.from)
    );
  });

  // Add selected line highlights for lines WITHOUT annotations
  if (selectedLines) {
    for (
      let lineNum = selectedLines.start;
      lineNum <= selectedLines.end;
      lineNum++
    ) {
      if (lineNum >= 1 && lineNum <= doc.lines) {
        // Skip if this line already has an annotation
        if (annotationsByLine.has(lineNum)) continue;

        const line = doc.line(lineNum);
        markers.push(
          Decoration.line({
            attributes: {
              class: 'line_selected',
              'data-line-selected': 'true'
            }
          }).range(line.from)
        );
      }
    }
  }

  // Sort markers by position
  markers.sort((a, b) => {
    if (a.from !== b.from) return a.from - b.from;
    return (a.value?.startSide || 0) - (b.value?.startSide || 0);
  });

  return Decoration.set(markers);
};
