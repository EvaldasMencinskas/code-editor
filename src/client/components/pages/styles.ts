import { med } from '@gUtils/client/breakpoint';
import styled from 'styled-components';

export const StyledPageCodeEditor = styled.div`
  min-height: 100vh;
  padding: 50px var(--pagePaddingSide);
  width: 100%;
  overflow-x: hidden;

  .page_container {
    width: 100%;
    max-width: var(--layoutWidth);
    margin: 0 auto;
  }

  .controls_bar {
    margin-bottom: 24px;
    padding: 16px 20px;
    background: rgba(15, 23, 42, 0.5);
    backdrop-filter: blur(8px);
    border-radius: 16px;
    border: 1px solid #334155;
    box-shadow:
      0 20px 25px -5px rgba(0, 0, 0, 0.1),
      0 10px 10px -5px rgba(0, 0, 0, 0.04);
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
  }

  .control_group {
    display: flex;
    align-items: center;
    gap: 12px;
    min-width: 200px;
    flex: 1;
    max-width: 280px;
  }

  .legend_container {
    display: flex;
    align-items: center;
    gap: 16px;
    font-size: 14px;
    color: #9ca3af;
  }

  .legend_item {
    display: flex;
    align-items: center;
    gap: 6px;
  }

  .legend_dot {
    width: 12px;
    height: 12px;
    border-radius: 50%;
  }

  .legend_dot_error {
    background-color: #ef4444;
  }

  .legend_dot_warning {
    background-color: #eab308;
  }

  .main_layout {
    display: grid;
    grid-template-columns: 1fr 450px;
    gap: 24px;
    margin-bottom: 24px;
    width: 100%;
    max-width: 100%;
    overflow-x: hidden;
  }

  .annotations_wrapper {
    margin-top: 24px;
  }

  .editor_container {
    background: rgba(30, 41, 59, 0.5);
    backdrop-filter: blur(8px);
    border-radius: 16px;
    border: 1px solid #334155;
    box-shadow:
      0 20px 25px -5px rgba(0, 0, 0, 0.1),
      0 10px 10px -5px rgba(0, 0, 0, 0.04);
    padding: 24px;
  }

  .editor_header {
    display: flex;
    align-items: center;
    justify-content: space-between;
    gap: 24px;
    margin-bottom: 24px;
  }

  .stats_section {
    margin-top: 24px;
    display: grid;
    grid-template-columns: repeat(3, minmax(0, 1fr));
    gap: 16px;
  }

  .stats_box {
    background: rgba(15, 23, 42, 0.5);
    border-radius: 8px;
    padding: 16px;
    border: 1px solid #334155;
  }

  .stats_label {
    color: #9ca3af;
    font-size: 14px;
    margin-bottom: 4px;
  }

  .stats_value {
    font-size: 24px;
    font-weight: 700;
  }

  .stats_value_lines {
    color: #ffffff;
  }

  .stats_value_errors {
    color: #f87171;
  }

  .stats_value_warnings {
    color: #facc15;
  }

  .form_container {
    background: rgba(30, 41, 59, 0.5);
    backdrop-filter: blur(8px);
    border-radius: 16px;
    border: 1px solid #334155;
    box-shadow:
      0 20px 25px -5px rgba(0, 0, 0, 0.1),
      0 10px 10px -5px rgba(0, 0, 0, 0.04);
    padding: 24px;
  }

  .form_title {
    font-size: 20px;
    font-weight: bold;
    color: #ffffff;
    margin: 0 0 20px 0;
  }

  .no_selection_message {
    text-align: center;
    padding: 60px 20px;
    color: #9ca3af;

    p {
      margin: 0 0 8px 0;
      font-size: 15px;
      color: #d1d5db;
    }

    .hint_text {
      font-size: 13px;
      color: #6b7280;
    }
  }

  .annotation_form {
    display: flex;
    flex-direction: column;
    gap: 16px;
  }

  .form_field {
    display: flex;
    flex-direction: column;
    gap: 8px;
  }

  .field_label {
    font-size: 14px;
    font-weight: 600;
    color: #d1d5db;
  }

  .selected_lines_display {
    padding: 12px 16px;
    background: rgba(59, 130, 246, 0.15);
    border: 2px solid rgba(59, 130, 246, 0.5);
    border-radius: 8px;
    color: #93c5fd;
    font-weight: 600;
    font-size: 15px;
  }

  .form_actions {
    display: flex;
    gap: 12px;
    margin-top: 8px;
  }

  ${med.max.md} {
    padding: 16px;

    .main_layout {
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .form_container {
      order: 1;
    }

    .editor_container {
      order: 2;
    }
  }

  ${med.max.sm} {
    padding: 12px;

    .controls_bar {
      padding: 12px 16px;
      flex-direction: column;
      align-items: stretch;
    }

    .control_group {
      width: 100%;
      max-width: 100%;
      min-width: auto;
    }

    .legend_container {
      justify-content: center;
      flex-wrap: wrap;
    }

    .editor_header {
      flex-direction: column;
      align-items: stretch;
      gap: 16px;
    }

    .stats_section {
      grid-template-columns: repeat(3, 1fr);
      gap: 8px;
    }

    .stats_box {
      padding: 8px 12px;
    }

    .stats_label {
      font-size: 12px;
    }

    .stats_value {
      font-size: 18px;
    }

    .main_layout {
      gap: 12px;
      min-width: 0;
    }

    .editor_container,
    .form_container {
      padding: 16px;
      min-width: 0;
      width: 100%;
    }

    .annotations_wrapper {
      min-width: 0;
      width: 100%;
    }
  }
`;
