import { FORM_FIELD_ERROR_BORDER_COLOR } from '@gConstants/client/client-constants';
import { CSSObjectWithLabel, GroupBase, StylesConfig } from 'react-select';
import { css } from 'styled-components';

import { NInputSelect } from '../input-select/input-select';

export const CSSBackgroundCf1f3f4 = css`
  /** labelTop vars */
  --fontLabelTop: normal normal normal 14px/20px Open Sans;
  --letterSpacingLabelTop: 0px;
  --colorLabelTop: #6d6e71;

  &.isDisabled {
    --colorLabelTop: #cccccc;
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
        minHeight: `${props?.minHeight ?? '50'}px`,
        borderRadius: '7px',
        backgroundColor: state?.isFocused ? '#FFFFFF' : '#F1F3F4',
        border: 'none'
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
          ...newBase
        };
      }

      return {
        ...newBase,
        boxShadow: state?.isFocused
          ? 'inset 0px 0px 0px 1px #5348b2, inset 0px 0px 0px 1px #5348b2'
          : 'transparent',
        ':hover': {
          boxShadow:
            'inset 0px 0px 0px 1px #5348b2, inset 0px 0px 0px 1px #5348b2'
        }
      };
    },
    valueContainer(base, state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        padding: '0 15px'
      };

      if (props?.propsSelect?.showIconLeft) {
        newBase.paddingLeft = '3px';
      }

      if (state?.isMulti) {
        newBase.paddingTop = '3px';
        newBase.paddingBottom = '3px';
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
        color: '#6D6E71'
      };

      if (props?.propsSelect?.floatingPlaceholder) {
        newBase.display = 'none';
      }

      if (state?.isDisabled) {
        newBase.color = '#CCCCCC';
      }

      return { ...newBase };
    },
    input(base, state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        margin: '0px',
        padding: '0px',
        font: 'normal normal 600 14px/19px Open Sans',
        letterSpacing: '0px',
        color: '#231F20'
      };

      if (state?.isDisabled) {
        newBase.color = '#CCCCCC';
      }

      return { ...newBase };
    },
    singleValue(base, state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        margin: '0px',
        font: 'normal normal 600 14px/19px Open Sans',
        letterSpacing: '0px',
        color: '#231F20'
      };

      if (state?.isDisabled) {
        newBase.color = '#CCCCCC';
      }

      return { ...newBase };
    },
    multiValue(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        borderRadius: '7px',
        backgroundColor: '#e6e5ff'
      };

      return { ...newBase };
    },
    multiValueLabel(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        padding: '10px',
        paddingRight: '4px',
        paddingLeft: '10px',
        font: 'normal normal 600 14px/20px Open Sans',
        letterSpacing: '0px',
        color: '#000000'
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
    dropdownIndicator(base, state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        paddingTop: '0px',
        paddingRight: '10px',
        paddingBottom: '0px',
        paddingLeft: '0px',
        transform: state?.isFocused ? 'rotateX(180deg)' : undefined
      };

      return { ...newBase };
    },
    menu(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        zIndex: '2',
        marginTop: '3px',
        paddingRight: '3px',
        borderRadius: '7px',
        backgroundColor: '#FFFFFF',
        boxShadow: '0px 3px 15px #00000029'
      };

      return { ...newBase };
    },
    menuList(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        padding: '10px',
        paddingRight: '3px',
        '::-webkit-scrollbar': {
          width: '4px'
        },
        '::-webkit-scrollbar-track': {
          WebkitBackfaceVisibility: 'inherit',
          backfaceVisibility: 'inherit',
          margin: '10px 0',
          borderRadius: '2px',
          background: 'transparent'
        },
        '::-webkit-scrollbar-thumb': {
          borderRadius: '2px',
          background: '#5348b2'
        },
        '::-webkit-scrollbar-thumb:hover': {
          background: '#5348b2'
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
        padding: '13px 10px',
        borderRadius: '7px',
        backgroundColor: state?.isSelected ? '#F0EFFF' : 'transparent',
        font: 'normal normal 600 14px/19px Open Sans',
        letterSpacing: '0px',
        color: '#000000',
        ':hover': {
          backgroundColor: state?.isSelected ? '#F0EFFF' : '#F1F3F4'
        }
      };

      return { ...newBase };
    },
    noOptionsMessage(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        font: 'normal normal normal 14px/22px Open Sans',
        letterSpacing: '0px',
        color: '#000000'
      };

      return { ...newBase };
    },
    loadingMessage(base, _state) {
      const newBase: CSSObjectWithLabel = {
        ...base,
        font: 'normal normal normal 14px/22px Open Sans',
        letterSpacing: '0px',
        color: '#000000'
      };

      return { ...newBase };
    }
  };
};
