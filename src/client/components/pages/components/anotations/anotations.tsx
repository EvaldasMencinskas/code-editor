import { SVGIconAlertCircle } from '@cIcons/svg/svg-icon-alert-circle';
import { SVGIconInfoCircle } from '@cIcons/svg/svg-icon-info-circle';
import { CodeAnnotation } from '@gTypes/client/code-editor';
import React from 'react';

import { StyledAnnotationsList } from './styles';

interface AnnotationsProps {
  annotations: CodeAnnotation[];
  onRemoveAnnotation: (id: string) => void;
}

export const Annotations = ({
  annotations,
  onRemoveAnnotation
}: AnnotationsProps) => {
  return (
    <StyledAnnotationsList>
      <div className="annotations_header">
        <div className="header_icon">
          <svg
            width="20"
            height="20"
            viewBox="0 0 20 20"
            fill="none"
            xmlns="http://www.w3.org/2000/svg"
          >
            <path
              d="M10 2C5.589 2 2 5.589 2 10s3.589 8 8 8 8-3.589 8-8-3.589-8-8-8z"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
            <path
              d="M10 6v4M10 14h.01"
              stroke="currentColor"
              strokeWidth="1.5"
              strokeLinecap="round"
              strokeLinejoin="round"
            />
          </svg>
        </div>
        <h3 className="header_title">Anotacijos</h3>
        <span className="annotations_count">{annotations.length}</span>
      </div>

      {annotations.length === 0 ? (
        <div className="empty_state">
          <div className="empty_icon">
            <svg
              viewBox="0 0 48 48"
              fill="none"
              xmlns="http://www.w3.org/2000/svg"
            >
              <path
                d="M24 44c11.046 0 20-8.954 20-20S35.046 4 24 4 4 12.954 4 24s8.954 20 20 20z"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
              <path
                d="M24 16v8M24 32h.02"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
              />
            </svg>
          </div>
          <p className="empty_message">Nėra anotacijų</p>
        </div>
      ) : (
        <div className="annotations_list_container">
          {annotations.map((annotation) => {
            const lineText =
              annotation.startLine === annotation.endLine
                ? `Eilutė ${annotation.startLine}`
                : `Eilutės ${annotation.startLine}-${annotation.endLine}`;

            return (
              <div
                key={annotation.id}
                className={`annotation_item annotation_${annotation.type}`}
              >
                <div className="annotation_header">
                  <div className="annotation_icon">
                    {annotation.type === 'error' ? (
                      <SVGIconAlertCircle />
                    ) : (
                      <SVGIconInfoCircle />
                    )}
                  </div>
                  <div className="annotation_content">
                    <div className="annotation_meta">
                      <span
                        className={`line_badge line_badge_${annotation.type}`}
                      >
                        {lineText}
                      </span>
                      <span
                        className={`type_label type_label_${annotation.type}`}
                      >
                        {annotation.type === 'error' ? 'Klaida' : 'Įspėjimas'}
                      </span>
                    </div>
                    {annotation.title && (
                      <h4 className="annotation_title">{annotation.title}</h4>
                    )}
                    <p className="annotation_message">{annotation.message}</p>
                  </div>
                </div>
                <button
                  type="button"
                  className="delete_button"
                  onClick={() => onRemoveAnnotation(annotation.id)}
                  aria-label="Ištrinti anotaciją"
                >
                  <svg
                    width="16"
                    height="16"
                    viewBox="0 0 16 16"
                    fill="none"
                    xmlns="http://www.w3.org/2000/svg"
                  >
                    <path
                      d="M12 4L4 12M4 4l8 8"
                      stroke="currentColor"
                      strokeWidth="2"
                      strokeLinecap="round"
                      strokeLinejoin="round"
                    />
                  </svg>
                </button>
              </div>
            );
          })}
        </div>
      )}
    </StyledAnnotationsList>
  );
};
