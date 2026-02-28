import { Button } from '@cComponents/utils/buttons/button';
import { Input } from '@cComponents/utils/inputs/input';
import { InputTextarea } from '@cComponents/utils/inputs/input-textarea';
import { SVGIconAlertCircle } from '@cIcons/svg/svg-icon-alert-circle';
import { SVGIconInfoCircle } from '@cIcons/svg/svg-icon-info-circle';
import { SVGIconPlus } from '@cIcons/svg/svg-icon-plus';
import { AnnotationType, CodeAnnotation } from '@gTypes/client/code-editor';
import React, { useState } from 'react';

import { StyledFormAddAnnotation } from './styles';

interface FormAddAnnotationProps {
  totalLines: number;
  onAddAnnotation: (annotation: CodeAnnotation) => void;
  selectedLines?: { start: number; end: number } | null;
  onLineSelect?: (startLine: number, endLine: number) => void;
}

interface NewAnnotationState {
  startLine: string;
  endLine: string;
  type: AnnotationType;
  title: string;
  message: string;
}

const DefaultValues: NewAnnotationState = {
  startLine: '',
  endLine: '',
  type: 'warning',
  title: '',
  message: ''
};

export const FormAddAnnotation = ({
  totalLines,
  onAddAnnotation,
  selectedLines,
  onLineSelect
}: FormAddAnnotationProps) => {
  const [showAddForm, setShowAddForm] = useState(false);
  const [newAnnotation, setNewAnnotation] =
    useState<NewAnnotationState>(DefaultValues);

  // Track if we're updating from external selection to prevent infinite loop
  const isExternalUpdateRef = React.useRef(false);

  // Pre-fill if lines are selected
  React.useEffect(() => {
    if (selectedLines) {
      isExternalUpdateRef.current = true;
      setNewAnnotation((previous) => ({
        ...previous,
        startLine: selectedLines.start.toString(),
        endLine:
          selectedLines.end === selectedLines.start
            ? ''
            : selectedLines.end.toString()
      }));
      setShowAddForm(true);
      // Reset flag after a short delay to allow state to settle
      setTimeout(() => {
        isExternalUpdateRef.current = false;
      }, 0);
    }
  }, [selectedLines]);

  // Update visual selection when form inputs change
  React.useEffect(() => {
    // Skip if this is from external selection or form is closed
    if (!onLineSelect || !showAddForm || isExternalUpdateRef.current) return;

    const start = Number.parseInt(newAnnotation.startLine, 10);
    const end = newAnnotation.endLine
      ? Number.parseInt(newAnnotation.endLine, 10)
      : start;

    // Only trigger if we have valid line numbers
    if (!Number.isNaN(start) && start >= 1 && start <= totalLines) {
      const validEnd = Math.min(Number.isNaN(end) ? start : end, totalLines);
      onLineSelect(start, validEnd);
    }
  }, [
    newAnnotation.startLine,
    newAnnotation.endLine,
    showAddForm,
    onLineSelect,
    totalLines
  ]);

  const handleAddAnnotation = () => {
    if (!newAnnotation.startLine || !newAnnotation.message) return;

    const annotation: CodeAnnotation = {
      id: `custom-${Date.now()}`,
      startLine: Number.parseInt(newAnnotation.startLine, 10),
      endLine: newAnnotation.endLine
        ? Number.parseInt(newAnnotation.endLine, 10)
        : Number.parseInt(newAnnotation.startLine, 10),
      type: newAnnotation.type,
      title: newAnnotation.title || undefined,
      message: newAnnotation.message
    };

    onAddAnnotation(annotation);
    setNewAnnotation(DefaultValues);
    setShowAddForm(false);
  };

  const handleCancel = () => {
    setNewAnnotation(DefaultValues);
    setShowAddForm(false);
  };

  return (
    <StyledFormAddAnnotation className="form_container">
      <div className="form_header">
        <h3 className="form_title">
          <span className="title_icon">
            <SVGIconPlus />
          </span>
          Pridėti anotaciją
        </h3>
      </div>

      {!showAddForm ? (
        <div className="collapsed_state">
          <div className="new_annotation_button_wrapper">
            <Button
              propsButton={{
                onClick: () => setShowAddForm(true),
                type: 'button'
              }}
              styleColor="background-c-ffffff-t-8a5888"
              heightButton="43"
              paddingSideButton="20"
              iconName="SVGIconPlus"
              iconPlacement="left"
            >
              Nauja anotacija
            </Button>
          </div>
        </div>
      ) : (
        <div className="form_content">
          {/* Line Numbers */}
          <div className="line_numbers_grid">
            <div className="form_field">
              <label className="field_label">Pradžios eilutė *</label>
              <Input
                propsInput={{
                  type: 'number',
                  min: 1,
                  max: totalLines,
                  value: newAnnotation.startLine,
                  onChange: (e) =>
                    setNewAnnotation({
                      ...newAnnotation,
                      startLine: e.target.value
                    }),
                  placeholder: '1'
                }}
                styleColor="background-c-f1f3f4"
                heightInput="40"
              />
            </div>
            <div className="form_field">
              <label className="field_label">Pabaigos eilutė</label>
              <Input
                propsInput={{
                  type: 'number',
                  min: Number.parseInt(newAnnotation.startLine, 10) || 1,
                  max: totalLines,
                  value: newAnnotation.endLine,
                  onChange: (e) =>
                    setNewAnnotation({
                      ...newAnnotation,
                      endLine: e.target.value
                    }),
                  placeholder: 'Tuščia = 1 eilutė'
                }}
                styleColor="background-c-f1f3f4"
                heightInput="40"
              />
            </div>
          </div>

          {/* Type Selector */}
          <div className="form_field">
            <label className="field_label">Tipas *</label>
            <div className="type_selector">
              <button
                type="button"
                className={`type_button type_warning ${
                  newAnnotation.type === 'warning' ? 'active' : ''
                }`}
                onClick={() =>
                  setNewAnnotation({ ...newAnnotation, type: 'warning' })
                }
              >
                <SVGIconInfoCircle />
                Įspėjimas
              </button>
              <button
                type="button"
                className={`type_button type_error ${
                  newAnnotation.type === 'error' ? 'active' : ''
                }`}
                onClick={() =>
                  setNewAnnotation({ ...newAnnotation, type: 'error' })
                }
              >
                <SVGIconAlertCircle />
                Klaida
              </button>
            </div>
          </div>

          {/* Title */}
          <div className="form_field">
            <label className="field_label">Pavadinimas</label>
            <Input
              propsInput={{
                type: 'text',
                value: newAnnotation.title,
                onChange: (e) =>
                  setNewAnnotation({ ...newAnnotation, title: e.target.value }),
                placeholder: 'Trumpas aprašymas...'
              }}
              styleColor="background-c-f1f3f4"
              heightInput="40"
            />
          </div>

          {/* Message */}
          <div className="form_field">
            <label className="field_label">Žinutė *</label>
            <InputTextarea
              propsTextarea={{
                value: newAnnotation.message,
                onChange: (e) =>
                  setNewAnnotation({
                    ...newAnnotation,
                    message: e.target.value
                  }),
                placeholder: 'Detalus paaiškinimas...',
                rows: 4
              }}
              styleColor="background-c0f172a"
            />
          </div>

          {/* Action Buttons */}
          <div className="form_actions">
            <div className="submit_button_wrapper">
              <Button
                propsButton={{
                  onClick: handleAddAnnotation,
                  type: 'button',
                  disabled: !newAnnotation.startLine || !newAnnotation.message
                }}
                styleColor="background-c-ffffff-t-8a5888"
                heightButton="43"
                paddingSideButton="20"
              >
                Pridėti
              </Button>
            </div>
            <div className="cancel_button_wrapper">
              <Button
                propsButton={{
                  onClick: handleCancel,
                  type: 'button'
                }}
                styleColor="text-c-c000000"
                heightButton="43"
                paddingSideButton="10"
                iconName="SVGIconClose1"
                iconPlacement="left"
              />
            </div>
          </div>
        </div>
      )}
    </StyledFormAddAnnotation>
  );
};
