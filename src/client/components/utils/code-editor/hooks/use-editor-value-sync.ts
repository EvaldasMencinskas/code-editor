import { EditorView } from 'codemirror';
import { useEffect } from 'react';

interface UseEditorValueSyncParams {
  viewRef: React.RefObject<EditorView | null>;
  value: string;
}

export const useEditorValueSync = ({
  viewRef,
  value
}: UseEditorValueSyncParams) => {
  useEffect(() => {
    const view = viewRef.current;
    if (!view) return;

    const currentValue = view.state.doc.toString();
    if (currentValue !== value) {
      view.dispatch({
        changes: { from: 0, to: currentValue.length, insert: value }
      });
    }
  }, [value, viewRef]);
};
