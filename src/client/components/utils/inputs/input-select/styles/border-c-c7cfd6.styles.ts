import { FORM_FIELD_ERROR_BORDER_COLOR } from '@gConstants/client/client-constants';
import { CSSObjectWithLabel, GroupBase, StylesConfig } from 'react-select';
import { css } from 'styled-components';

import { NInputSelect } from '../input-select/input-select';

export const CSSBorderCc7cfd6 = css`
  width: 280px;

  /** labelTop vars */
  --fontLabelTop: normal normal 500 14px/20px Open Sans;
  --letterSpacingLabelTop: 0px;
  --colorLabelTop: #d1d5db;

  &.isDisabled {
    --colorLabelTop: #6b7280;
  }

  @keyframes slideDown {
    from {
      opacity: 0;
      transform: translateY(-4px);
    }
    to {
      opacity: 1;
      transform: translateY(0);
    }
  }
`;

export const HandlerReactSelectStyles = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: NInputSelect.TProps<IsMulti, Option, Group>
): StylesConfig<Option, IsMulti, Group> | undefined => {
  return {
    control(base, state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        minHeight: `${props?.minHeight ?? '40'}px`,
        height: '40px',
        borderRadius: '6px',
        backgroundColor: state?.isDisabled
          ? 'rgba(15, 23, 42, 0.3)'
          : 'rgba(15, 23, 42, 0.5)',
        border: 'none',
        transition: 'all 0.2s ease-in-out',
        cursor: 'pointer'
      };

      if (props?.propsSelect?.msgError) {
        return {
          ...newBase,
          boxShadow: `inset 0 0 0 1px ${FORM_FIELD_ERROR_BORDER_COLOR}`,
          ':hover': {
            boxShadow: `inset 0 0 0 1px ${FORM_FIELD_ERROR_BORDER_COLOR}`
          }
        };
      }

      if (state?.isDisabled) {
        return {
          ...newBase,
          backgroundColor: 'rgba(15, 23, 42, 0.3)',
          cursor: 'not-allowed'
        };
      }

      return {
        ...newBase,
        boxShadow: state?.isFocused
          ? 'inset 0 0 0 1px #8b5cf6, 0 0 0 2px rgba(139, 92, 246, 0.2)'
          : 'inset 0 0 0 1px #475569',
        ':hover': {
          backgroundColor: 'rgba(15, 23, 42, 0.6)',
          boxShadow: state?.isFocused
            ? 'inset 0 0 0 1px #8b5cf6, 0 0 0 2px rgba(139, 92, 246, 0.2)'
            : 'inset 0 0 0 1px #64748b'
        }
      };
    },
    valueContainer(base, state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        padding: '8px 12px',
        display: 'flex',
        alignItems: 'center',
        gap: '8px'
      };

      if (props?.propsSelect?.showIconLeft) {
        newBase.paddingLeft = '4px';
      }

      if (state?.isMulti) {
        newBase.paddingTop = '6px';
        newBase.paddingBottom = '6px';
      }

      if (props?.propsSelect?.floatingPlaceholder) {
        newBase.paddingTop = '25px';
        newBase.paddingBottom = '6px';
      }

      if (
        props?.propsSelect?.floatingPlaceholder &&
        state?.isMulti &&
        state?.hasValue
      ) {
        newBase.paddingTop = '20px';
        newBase.paddingBottom = '0px';
      }

      return { ...newBase };
    },
    placeholder(base, state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        margin: '0px',
        font: 'normal normal normal 14px/20px Open Sans',
        letterSpacing: '0px',
        color: '#6b7280'
      };

      if (props?.propsSelect?.floatingPlaceholder) {
        newBase.display = 'none';
      }

      if (state?.isDisabled) {
        newBase.color = '#475569';
      }

      return { ...newBase };
    },
    input(base, state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        margin: '0px',
        padding: '0px',
        font: 'normal normal normal 14px/20px Open Sans',
        letterSpacing: '0px',
        color: '#ffffff'
      };

      if (state?.isDisabled) {
        newBase.color = '#94a3b8';
      }

      return { ...newBase };
    },
    singleValue(base, state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        margin: '0px',
        font: 'normal normal normal 14px/20px Open Sans',
        letterSpacing: '0px',
        color: '#ffffff'
      };

      if (state?.isDisabled) {
        newBase.color = '#94a3b8';
      }

      return { ...newBase };
    },
    multiValue(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        borderRadius: '6px',
        backgroundColor: 'rgba(139, 92, 246, 0.15)'
      };

      return { ...newBase };
    },
    multiValueLabel(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        padding: '10px',
        paddingRight: '4px',
        paddingLeft: '10px',
        font: 'normal normal normal 13px/20px Open Sans',
        letterSpacing: '0px',
        color: '#c4b5fd'
      };

      if (props?.propsSelect?.floatingPlaceholder) {
        newBase.padding = '3px';
      }

      return { ...newBase };
    },
    multiValueRemove(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        paddingLeft: '0px',
        paddingRight: '10px',
        ':hover': {
          backgroundColor: 'transparent',
          color: 'transparent'
        }
      };

      return { ...newBase };
    },
    clearIndicator(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        paddingTop: '0px',
        paddingRight: '7px',
        paddingBottom: '0px',
        paddingLeft: '0px'
      };

      return { ...newBase };
    },
    indicatorSeparator(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        display: 'none'
      };

      return { ...newBase };
    },
    dropdownIndicator(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        paddingTop: '0px',
        paddingRight: '12px',
        paddingBottom: '0px',
        paddingLeft: '0px',
        color: '#94a3b8',
        transition: 'none',
        ':hover': {
          color: '#94a3b8',
          backgroundColor: 'transparent'
        }
      };

      return { ...newBase };
    },
    menu(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        zIndex: '50',
        marginTop: '4px',
        borderRadius: '8px',
        backgroundColor: '#0f172a',
        border: '1px solid #475569',
        boxShadow:
          '0 10px 15px -3px rgba(0, 0, 0, 0.3), 0 4px 6px -2px rgba(0, 0, 0, 0.2)',
        animation: 'slideDown 0.15s ease-out'
      };

      return { ...newBase };
    },
    menuList(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        padding: '4px',
        maxHeight: '300px',
        overflowY: 'auto',
        overflowX: 'hidden',
        '::-webkit-scrollbar': {
          width: '6px'
        },
        '::-webkit-scrollbar-track': {
          background: 'rgba(15, 23, 42, 0.3)',
          borderRadius: '3px'
        },
        '::-webkit-scrollbar-thumb': {
          background: '#475569',
          borderRadius: '3px'
        },
        '::-webkit-scrollbar-thumb:hover': {
          background: '#64748b'
        }
      };

      return { ...newBase };
    },
    option(base, state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        cursor: 'pointer',
        display: 'flex',
        alignItems: 'center',
        position: 'relative',
        padding: '8px 32px 8px 12px',
        minHeight: '36px',
        borderRadius: '6px',
        backgroundColor: state?.isSelected
          ? 'rgba(139, 92, 246, 0.15)'
          : 'transparent',
        font: 'normal normal normal 14px/20px Open Sans',
        letterSpacing: '0px',
        color: state?.isSelected ? '#c4b5fd' : '#ffffff',
        fontWeight: state?.isSelected ? 500 : 400,
        transition: 'all 0.15s ease-in-out',
        userSelect: 'none',
        outline: 'none',
        ':hover': {
          backgroundColor: state?.isSelected
            ? 'rgba(139, 92, 246, 0.2)'
            : '#1e293b'
        },
        ':focus': {
          backgroundColor: '#1e293b',
          outline: 'none'
        }
      };

      return { ...newBase };
    },
    noOptionsMessage(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        font: 'normal normal normal 14px/20px Open Sans',
        letterSpacing: '0px',
        color: '#9ca3af'
      };

      return { ...newBase };
    },
    loadingMessage(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        font: 'normal normal normal 14px/20px Open Sans',
        letterSpacing: '0px',
        color: '#9ca3af'
      };

      return { ...newBase };
    }
  };
};
