import styled from 'styled-components';

export const StyledAnnotationsList = styled.div`
  background: rgba(30, 41, 59, 0.5);
  backdrop-filter: blur(8px);
  border-radius: 16px;
  border: 1px solid #334155;
  padding: 24px;
  box-shadow: 0 25px 50px -12px rgba(0, 0, 0, 0.25);

  .annotations_header {
    display: flex;
    align-items: center;
    gap: 12px;
    margin-bottom: 20px;
  }

  .header_icon {
    display: flex;
    align-items: center;
    justify-content: center;
    color: #60a5fa;

    svg {
      width: 20px;
      height: 20px;
    }
  }

  .header_title {
    color: #ffffff;
    font-size: 20px;
    font-weight: 600;
    line-height: 28px;
    margin: 0;
  }

  .annotations_count {
    color: #9ca3af;
    font-size: 14px;
    font-weight: 500;
    margin-left: auto;
  }

  .annotations_list_container {
    display: flex;
    flex-direction: column;
    gap: 8px;
    max-height: 400px;
    overflow-y: auto;

    /* Custom scrollbar */
    &::-webkit-scrollbar {
      width: 6px;
    }

    &::-webkit-scrollbar-track {
      background: transparent;
    }

    &::-webkit-scrollbar-thumb {
      background: #475569;
      border-radius: 3px;

      &:hover {
        background: #64748b;
      }
    }
  }

  .annotation_item {
    position: relative;
    display: flex;
    flex-direction: column;
    gap: 8px;
    padding: 16px;
    border-radius: 8px;
    border-left: 4px solid;
    backdrop-filter: blur(8px);
    transition: all 0.2s ease-in-out;
    cursor: default;

    &.annotation_error {
      background: rgba(127, 29, 29, 0.2);
      border-left-color: #ef4444;

      &:hover {
        background: rgba(127, 29, 29, 0.3);
      }

      .annotation_icon {
        color: #f87171;
      }
    }

    &.annotation_warning {
      background: rgba(113, 63, 18, 0.2);
      border-left-color: #eab308;

      &:hover {
        background: rgba(113, 63, 18, 0.3);
      }

      .annotation_icon {
        color: #fbbf24;
      }
    }

    &:hover .delete_button {
      opacity: 1;
    }
  }

  .annotation_header {
    display: flex;
    align-items: flex-start;
    gap: 8px;
  }

  .annotation_icon {
    display: flex;
    align-items: center;
    justify-content: center;
    flex-shrink: 0;
    margin-top: 2px;

    svg {
      width: 16px;
      height: 16px;
    }
  }

  .annotation_content {
    flex: 1;
    display: flex;
    flex-direction: column;
    gap: 8px;
    min-width: 0;
  }

  .annotation_meta {
    display: flex;
    align-items: center;
    gap: 8px;
    flex-wrap: wrap;
  }

  .line_badge {
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;

    &.line_badge_error {
      background: rgba(239, 68, 68, 0.2);
      color: #fca5a5;
    }

    &.line_badge_warning {
      background: rgba(234, 179, 8, 0.2);
      color: #fde047;
    }
  }

  .type_label {
    padding: 2px 8px;
    border-radius: 4px;
    font-size: 12px;
    font-weight: 500;
    white-space: nowrap;

    &.type_label_error {
      background: rgba(239, 68, 68, 0.2);
      color: #fca5a5;
    }

    &.type_label_warning {
      background: rgba(234, 179, 8, 0.2);
      color: #fde047;
    }
  }

  .annotation_title {
    color: #ffffff;
    font-size: 14px;
    font-weight: 600;
    line-height: 20px;
    margin: 0;
  }

  .annotation_message {
    color: #d1d5db;
    font-size: 13px;
    font-weight: 400;
    line-height: 18px;
    margin: 0;
    word-break: break-word;
  }

  .delete_button {
    position: absolute;
    top: 12px;
    right: 12px;
    width: 32px;
    height: 32px;
    padding: 0;
    border: none;
    border-radius: 6px;
    background: transparent;
    color: #9ca3af;
    cursor: pointer;
    opacity: 0;
    transition: all 0.2s ease-in-out;
    display: flex;
    align-items: center;
    justify-content: center;

    &:hover {
      background: rgba(239, 68, 68, 0.2);
      color: #f87171;
    }

    &:active {
      transform: scale(0.95);
    }

    svg {
      width: 16px;
      height: 16px;
    }
  }

  .empty_state {
    display: flex;
    flex-direction: column;
    align-items: center;
    justify-content: center;
    padding: 40px 20px;
    text-align: center;
    color: #9ca3af;
  }

  .empty_icon {
    width: 48px;
    height: 48px;
    margin-bottom: 12px;
    color: #475569;

    svg {
      width: 100%;
      height: 100%;
    }
  }

  .empty_message {
    font-size: 14px;
    font-weight: 500;
    line-height: 20px;
    margin: 0;
  }
`;
