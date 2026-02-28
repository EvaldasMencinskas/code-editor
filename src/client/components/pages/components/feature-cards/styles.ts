import { med } from '@gUtils/client/breakpoint';
import styled from 'styled-components';

export const StyledFeatureCards = styled.div`
  .feature_cards_container {
    display: grid;
    grid-template-columns: repeat(3, 1fr);
    gap: 24px;
    margin-top: 32px;
  }

  .feature_card {
    background: rgba(30, 41, 59, 0.3);
    backdrop-filter: blur(4px);
    padding: 24px;
    border-radius: 12px;
    border: 1px solid #334155;
    transition: all 0.3s ease-in-out;
    box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1);
  }

  .feature_card:hover {
    transform: translateY(-4px);
    box-shadow: 0 10px 20px -5px rgba(0, 0, 0, 0.3);
    border-color: #475569;
  }

  .icon_container {
    width: 48px;
    height: 48px;
    display: flex;
    align-items: center;
    justify-content: center;
    border-radius: 8px;
    margin-bottom: 16px;
    transition: transform 0.3s ease-in-out;
  }

  .feature_card:hover .icon_container {
    transform: scale(1.1) rotate(5deg);
  }

  .icon_container_purple {
    background: rgba(168, 85, 247, 0.2);
  }

  .icon_container_pink {
    background: rgba(236, 72, 153, 0.2);
  }

  .icon_container_blue {
    background: rgba(59, 130, 246, 0.2);
  }

  .feature_icon {
    width: 24px;
    height: 24px;
  }

  .feature_title {
    font-size: 20px;
    font-weight: 600;
    line-height: 28px;
    color: #ffffff;
    margin-bottom: 8px;
  }

  .feature_description {
    font-size: 14px;
    line-height: 20px;
    color: #9ca3af;
    margin: 0;
  }

  ${med.max.md} {
    .feature_cards_container {
      grid-template-columns: 1fr;
      gap: 16px;
    }

    .feature_card {
      padding: 20px;
    }

    .feature_title {
      font-size: 18px;
      line-height: 24px;
    }

    .feature_description {
      font-size: 13px;
      line-height: 18px;
    }
  }

  ${med.max.sm} {
    .feature_cards_container {
      gap: 16px;
    }
  }
`;
