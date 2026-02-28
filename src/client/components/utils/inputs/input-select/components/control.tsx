import { JoinClasses } from '@gUtils/client/join-classes';
import React from 'react';
import { components, ControlProps, GroupBase } from 'react-select';
import styled, { css } from 'styled-components';

export const Control = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: ControlProps<Option, IsMulti, Group>
) => {
  return (
    <>
      {props?.selectProps?.floatingPlaceholder ? (
        <ContainerLabel
          isFloating={props.isFocused || props.hasValue}
          showIconLeft={props?.selectProps?.showIconLeft}
          isDisabled={props?.selectProps?.isDisabled}
        >
          {props?.selectProps?.placeholder}
        </ContainerLabel>
      ) : null}

      <components.Control {...props}>
        {props?.selectProps?.showIconLeft ? (
          <ContainerIconLeft
            className={JoinClasses(
              `Control_IconLeft`,
              props?.selectProps?.onClickLeftIcon ? 'onClickLeftIcon' : ''
            )}
            onClick={() => props?.selectProps?.onClickLeftIcon?.()}
          >
            {props?.selectProps?.customIconLeft ??
              props?.selectProps?.iconLeft ??
              ''}
          </ContainerIconLeft>
        ) : null}

        {props?.children}

        {props?.selectProps?.showIconRight ? (
          <ContainerIconRight
            className={JoinClasses(
              `Control_IconRight`,
              props?.selectProps?.onClickRightIcon ? 'onClickRightIcon' : ''
            )}
            onClick={() => props?.selectProps?.onClickRightIcon?.()}
          >
            {props?.selectProps?.customIconRight ??
              props?.selectProps?.iconRight ??
              ''}
          </ContainerIconRight>
        ) : null}
      </components.Control>
    </>
  );
};

const ContainerLabel = styled.label<{
  isFloating?: boolean;
  showIconLeft?: boolean;
  isDisabled?: boolean;
}>`
  --transition: 0.3s ease all;

  --topPlaceholder: 0px;
  --displayPlaceholder: flex;
  --heightPlaceholder: 100%;
  --paddingLeftPlaceholder: 15px;
  --fontPlaceholder: normal normal normal 14px/19px Open Sans;
  --letterSpacingPlaceholder: 0px;
  --colorPlaceholder: #6d6e71;

  transition: var(--transition);
  z-index: 1;
  pointer-events: none;
  /* background-color: red; */

  position: absolute;
  top: var(--topPlaceholder);
  left: var(--paddingLeftPlaceholder);

  width: 60%;
  height: var(--heightPlaceholder);

  display: var(--displayPlaceholder);
  align-items: center;

  font: var(--fontPlaceholder);
  letter-spacing: var(--letterSpacingPlaceholder);
  color: var(--colorPlaceholder);

  ${(props) => {
    if (props?.isFloating) {
      return css`
        --topPlaceholder: 6px;
        --heightPlaceholder: 17px;
        --displayPlaceholder: flex;
        --fontPlaceholder: normal normal normal 12px/20px Open Sans;
      `;
    }
  }}

  ${(props) => {
    if (props?.showIconLeft) {
      return css`
        --paddingLeftPlaceholder: 37px;
      `;
    }
  }}

${(props) => {
    if (props?.isDisabled) {
      return css`
        --colorPlaceholder: #cccccc;
      `;
    }
  }}
`;

const ContainerIconLeft = styled.div`
  width: 24px;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-left: 10px;

  &.onClickLeftIcon {
    cursor: pointer;
  }
`;

const ContainerIconRight = styled.div`
  width: 24px;

  display: flex;
  align-items: center;
  justify-content: center;

  margin-right: 10px;
  margin-left: 3px;

  &.onClickRightIcon {
    cursor: pointer;
  }
`;
