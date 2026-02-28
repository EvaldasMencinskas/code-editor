import { med } from '@gUtils/client/breakpoint';
import styled from 'styled-components';

export const StyledInstructionsBlock = styled.div`
  .instructions_container {
    margin-top: 32px;
    padding: 24px;
    background: rgba(30, 41, 59, 0.3);
    backdrop-filter: blur(4px);
    border: 1px solid #334155;
    border-radius: 12px;
    transition: all 0.3s ease-in-out;
  }

  .instructions_container:hover {
    border-color: #475569;
    background: rgba(30, 41, 59, 0.4);
  }

  .instructions_heading {
    display: flex;
    align-items: center;
    gap: 8px;
    font-size: 20px;
    font-weight: 600;
    line-height: 28px;
    color: #ffffff;
    margin-bottom: 12px;
  }

  .instructions_heading_icon {
    width: 20px;
    height: 20px;
    color: #c084fc;
    flex-shrink: 0;
    stroke: #c084fc;
  }

  .instructions_list {
    display: flex;
    flex-direction: column;
    gap: 8px;
    color: #d1d5db;
    font-size: 14px;
    line-height: 20px;
    list-style: none;
    margin: 0;
    padding: 0;
  }

  .instruction_item {
    display: flex;
    align-items: flex-start;
    gap: 8px;
    padding: 4px 0;
    transition: all 0.2s ease-in-out;
  }

  .instruction_item:hover {
    transform: translateX(4px);
    color: #ffffff;
  }

  .instruction_bullet {
    color: #c084fc;
    margin-top: 4px;
    font-size: 20px;
    line-height: 1;
    flex-shrink: 0;
    min-width: 16px;
    text-align: center;
  }

  .instruction_content {
    flex: 1;
    min-width: 0;
  }

  .instruction_content kbd {
    display: inline-block;
    padding: 2px 6px;
    font-size: 12px;
    font-family: 'Monaco', 'Courier New', monospace;
    line-height: 1.4;
    background: #334155;
    border-radius: 4px;
    color: #f1f5f9;
    box-shadow:
      0 1px 2px rgba(0, 0, 0, 0.2),
      inset 0 -1px 0 rgba(0, 0, 0, 0.2);
    border: 1px solid #475569;
    margin: 0 2px;
    transition: all 0.2s ease-in-out;
  }

  .instruction_content kbd:hover {
    background: #475569;
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  .instruction_item strong {
    font-weight: 600;
    color: #ffffff;
    margin-right: 4px;
  }

  .instruction_kbd {
    display: inline-block;
    padding: 2px 6px;
    font-size: 12px;
    font-family: 'Monaco', 'Courier New', monospace;
    line-height: 1.4;
    background: #334155;
    border-radius: 4px;
    color: #f1f5f9;
    box-shadow:
      0 1px 2px rgba(0, 0, 0, 0.2),
      inset 0 -1px 0 rgba(0, 0, 0, 0.2);
    border: 1px solid #475569;
    margin: 0 2px;
    transition: all 0.2s ease-in-out;
  }

  .instruction_kbd:hover {
    background: #475569;
    transform: translateY(-1px);
    box-shadow: 0 2px 4px rgba(0, 0, 0, 0.3);
  }

  .instruction_highlight_red {
    color: #f87171;
    font-weight: 600;
  }

  .instruction_highlight_yellow {
    color: #facc15;
    font-weight: 600;
  }

  .instruction_highlight_blue {
    color: #60a5fa;
    font-weight: 600;
    font-size: 16px;
  }

  ${med.max.md} {
    .instructions_container {
      margin-top: 24px;
      padding: 20px;
    }

    .instructions_heading {
      font-size: 18px;
      line-height: 24px;
      margin-bottom: 12px;
    }

    .instructions_list {
      font-size: 13px;
      line-height: 18px;
      gap: 12px;
    }

    .instruction_bullet {
      font-size: 18px;
    }

    .instruction_kbd {
      font-size: 11px;
      padding: 1px 4px;
    }
  }

  ${med.max.sm} {
    .instructions_container {
      padding: 20px;
    }

    .instructions_list {
      gap: 12px;
    }
  }
`;
