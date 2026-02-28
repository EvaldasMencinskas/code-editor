export type AnnotationType = 'error' | 'warning';

export interface CodeAnnotation {
  /** Unique identifier for this annotation */
  id: string;
  /** Type of annotation */
  type: AnnotationType;
  /** Starting line number (1-indexed) */
  startLine: number;
  /** Ending line number (1-indexed), inclusive */
  endLine: number;
  /** Detailed explanation message */
  message: string;
  /** Optional: Short title */
  title?: string;
}

export type SupportedLanguage =
  | 'javascript'
  | 'typescript'
  | 'python'
  | 'html'
  | 'css'
  | 'json';

export interface CodeEditorProps {
  /** Initial code content */
  value: string;
  /** Callback when code changes */
  onChange?: (value: string) => void;
  /** Programming language for syntax highlighting */
  language?: SupportedLanguage;
  /** Array of code annotations */
  annotations?: CodeAnnotation[];
  /** Whether the editor is read-only */
  readOnly?: boolean;
  /** Custom CSS class name */
  className?: string;
  /** Placeholder text when editor is empty */
  placeholder?: string;
  /** Editor height */
  height?: string;
  /** Whether to show line numbers */
  showLineNumbers?: boolean;
  /** Callback when lines are selected */
  onLineSelect?: (startLine: number, endLine: number) => void;
  /** Selected line range */
  selectedLines?: { start: number; end: number } | null;
}
