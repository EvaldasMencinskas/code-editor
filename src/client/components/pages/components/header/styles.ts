import { med } from '@gUtils/client/breakpoint';
import styled from 'styled-components';

export const StyledHeader = styled.header`
  margin-bottom: 48px;
  text-align: center;

  .header_title_wrapper {
    margin-bottom: 16px;
  }

  .page_title {
    font-size: 48px;
    font-weight: 700;
    background: linear-gradient(
      to right,
      #c084fc 0%,
      #f472b6 50%,
      #c084fc 100%
    );
    background-clip: text;
    -webkit-background-clip: text;
    -webkit-text-fill-color: transparent;
    margin: 0 0 16px 0;
    display: inline-flex;
    align-items: center;
    gap: 16px;
  }

  .title_icon {
    display: inline-flex;
    align-items: center;
    justify-content: center;
    width: 32px;
    height: 32px;
  }

  .spinning_icon_clockwise {
    animation: spin_clockwise 2s linear infinite;
    transform-origin: center;
  }

  .spinning_icon_counter_clockwise {
    animation: spin_counter_clockwise 2s linear infinite;
    transform-origin: center;
  }

  @keyframes spin_clockwise {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(360deg);
    }
  }

  @keyframes spin_counter_clockwise {
    from {
      transform: rotate(0deg);
    }
    to {
      transform: rotate(-360deg);
    }
  }

  .page_description {
    font-size: 18px;
    color: #d1d5db;
    margin: 0 auto 24px auto;
    max-width: 672px;
    line-height: 1.6;
  }

  .badges_container {
    display: flex;
    align-items: center;
    justify-content: center;
    gap: 12px;
    flex-wrap: wrap;
  }

  .badge {
    display: inline-flex;
    align-items: center;
    gap: 6px;
    padding: 8px 16px;
    border-radius: 20px;
    font-size: 14px;
    font-weight: 500;
    border: 1px solid;
  }

  .badge_icon {
    font-size: 12px;
    width: 12px;
    height: 12px;
    display: inline-flex;
    align-items: center;
    justify-content: center;
  }

  .badge_purple {
    background-color: rgba(168, 85, 247, 0.2);
    color: #d8b4fe;
    border-color: rgba(168, 85, 247, 0.3);
  }

  .badge_pink {
    background-color: rgba(236, 72, 153, 0.2);
    color: #f9a8d4;
    border-color: rgba(236, 72, 153, 0.3);
  }

  .badge_blue {
    background-color: rgba(59, 130, 246, 0.2);
    color: #93c5fd;
    border-color: rgba(59, 130, 246, 0.3);
  }

  ${med.max.md} {
    .page_title {
      font-size: 28px;
    }
  }

  ${med.max.sm} {
    margin-bottom: 16px;

    .page_title {
      font-size: 24px;
    }

    .page_description {
      font-size: 14px;
    }
  }
`;
