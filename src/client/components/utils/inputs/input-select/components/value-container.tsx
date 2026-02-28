import React from 'react';
import { components, GroupBase, ValueContainerProps } from 'react-select';
import styled from 'styled-components';

export const ValueContainer = <
  IsMulti extends boolean = false,
  Option = G.TSelect,
  Group extends GroupBase<Option> = GroupBase<Option>
>(
  props: ValueContainerProps<Option, IsMulti, Group>
) => {
  return (
    <>
      <components.ValueContainer {...props}>
        {props?.selectProps?.showLabelNoHideOptionsMultiSelect &&
        props?.hasValue ? (
          <ContainerValueContainer>
            <div className="labelNoHideOptionsMultiSelect">
              {props?.selectProps?.labelNoHideOptionsMultiSelect?.(
                // @ts-ignore
                props?.selectProps?.value?.length || 1
              )}
            </div>
            {props?.children}
          </ContainerValueContainer>
        ) : (
          props?.children
        )}
      </components.ValueContainer>
    </>
  );
};

const ContainerValueContainer = styled.div`
  display: flex;
  align-items: center;
  flex: 1;
  flex-wrap: wrap;

  .labelNoHideOptionsMultiSelect {
    margin-right: 10px;

    font: normal normal 600 14px/19px Open Sans;
    letter-spacing: 0px;
    color: #231f20;
  }
`;
