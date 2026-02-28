import { FormAddAnnotation } from '@cComponents/modals-and-forms/add-annotation';
import { Annotations } from '@cComponents/pages/components/anotations/anotations';
import { FeatureCards } from '@cComponents/pages/components/feature-cards/feature-cards';
import { Header } from '@cComponents/pages/components/header/header';
import { InstructionsBlock } from '@cComponents/pages/components/instructions-block/instructions-block';
import { CodeEditor } from '@cComponents/utils/code-editor';
import { InputSelect } from '@cComponents/utils/inputs/input-select/input-select';
import { SVGIconCode2 } from '@cIcons/svg/svg-icon-code2';
import { CodeAnnotation, SupportedLanguage } from '@gTypes/client/code-editor';
import React, { useState } from 'react';

import { exampleCode, initialAnnotations } from './functions/code-examples';
import { StyledPageCodeEditor } from './styles';

const languageOptions: G.TSelect<SupportedLanguage>[] = [
  { value: 'javascript', label: 'JavaScript' },
  { value: 'typescript', label: 'TypeScript' },
  { value: 'python', label: 'Python' },
  { value: 'html', label: 'HTML' },
  { value: 'css', label: 'CSS' },
  { value: 'json', label: 'JSON' }
];

export const PageCodeEditor = () => {
  const [language, setLanguage] = useState<SupportedLanguage>('javascript');
  const [code, setCode] = useState(exampleCode.javascript);
  const [annotations, setAnnotations] = useState<CodeAnnotation[]>(
    initialAnnotations.javascript
  );

  // Form state - for line selection
  const [selectedLines, setSelectedLines] = useState<{
    start: number;
    end: number;
  } | null>(null);

  const handleLanguageChange = (
    selectedOption: G.TSelect<SupportedLanguage> | null
  ) => {
    if (selectedOption) {
      const newLanguage = selectedOption.value;
      setLanguage(newLanguage);
      setCode(exampleCode[newLanguage]);
      setAnnotations(initialAnnotations[newLanguage]);
      setSelectedLines(null);
    }
  };

  const handleLineSelect = (startLine: number, endLine: number) => {
    setSelectedLines({ start: startLine, end: endLine });
  };

  const handleRemoveAnnotation = (id: string) => {
    setAnnotations(annotations.filter((ann) => ann.id !== id));
  };

  const selectedLanguage = languageOptions.find(
    (opt) => opt.value === language
  );

  return (
    <StyledPageCodeEditor>
      <div className="page_container">
        <Header />

        <div className="main_layout">
          <div className="editor_container">
            <div className="editor_header">
              <div className="control_group">
                {/* @ts-ignore - Custom extended props for InputSelect */}
                <InputSelect<false, G.TSelect<SupportedLanguage>>
                  propsSelect={{
                    value: selectedLanguage,
                    options: languageOptions,
                    onChange: handleLanguageChange,
                    isSearchable: false,
                    placeholder: 'Pasirinkite kalbą...',
                    showIconLeft: true,
                    customIconLeft: (
                      <SVGIconCode2 width="16" height="16" stroke="#c084fc" />
                    ),
                    hideIndicatorSeparator: true
                  }}
                  styleColor="border-c-c7cfd6"
                  minHeight="40"
                />
              </div>
              <div className="legend_container">
                <div className="legend_item">
                  <div className="legend_dot legend_dot_error" />
                  <span>Klaidos</span>
                </div>
                <div className="legend_item">
                  <div className="legend_dot legend_dot_warning" />
                  <span>Įspėjimai</span>
                </div>
              </div>
            </div>

            <CodeEditor
              value={code}
              onChange={setCode}
              language={language}
              annotations={annotations}
              selectedLines={selectedLines}
              onLineSelect={handleLineSelect}
              height="600px"
              showLineNumbers
              placeholder="Write your code here..."
            />

            <div className="stats_section">
              <div className="stats_box">
                <div className="stats_label">Eilučių</div>
                <div className="stats_value stats_value_lines">
                  {code.split('\n').length}
                </div>
              </div>
              <div className="stats_box">
                <div className="stats_label">Klaidos</div>
                <div className="stats_value stats_value_errors">
                  {annotations.filter((a) => a.type === 'error').length}
                </div>
              </div>
              <div className="stats_box">
                <div className="stats_label">Įspėjimai</div>
                <div className="stats_value stats_value_warnings">
                  {annotations.filter((a) => a.type === 'warning').length}
                </div>
              </div>
            </div>
          </div>

          <div>
            <FormAddAnnotation
              totalLines={code.split('\n').length}
              onAddAnnotation={(annotation) => {
                setAnnotations([...annotations, annotation]);
                setSelectedLines(null);
              }}
              selectedLines={selectedLines}
              onLineSelect={(start, end) => {
                setSelectedLines({ start, end });
              }}
            />
            <div className="annotations_wrapper">
              <Annotations
                annotations={annotations}
                onRemoveAnnotation={handleRemoveAnnotation}
              />
            </div>
          </div>
        </div>

        <FeatureCards />
        <InstructionsBlock />
      </div>
    </StyledPageCodeEditor>
  );
};
