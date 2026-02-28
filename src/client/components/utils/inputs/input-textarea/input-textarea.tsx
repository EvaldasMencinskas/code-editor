import { FORM_REQUIRED_FIELD_COLOR } from '@gConstants/client/client-constants';
import { JoinClasses } from '@gUtils/client/join-classes';
import React from 'react';
import styled from 'styled-components';

import { CSSBackgroundC0F172A } from './styles/background.styles';
import {
  CSSInputTextarea,
  CSSInputTextareaBorderRadius,
  CSSInputTextareaFloatingPlaceholder,
  CSSInputTextareaHeight
} from './styles/default.styles';

export const InputTextarea = React.forwardRef<
  HTMLTextAreaElement,
  NInputTextarea.TProps
>((props, ref) => {
  const reactIdTextarea = React.useId();
  const idTextarea = props?.propsTextarea?.id ?? reactIdTextarea;

  const refPre = React.useRef<HTMLPreElement | null>(null);
  const refTextarea =
    props?.propsTextarea?.ref ??
    ref ??
    // eslint-disable-next-line react-hooks/rules-of-hooks
    React.useRef<HTMLTextAreaElement | null>(null);

  const classNames = [
    props?.styleType ?? 'default',
    props?.styleColor ?? 'background-c-f1f3f4',
    props?.msgError ? 'isError' : '',
    props?.propsTextarea?.disabled ? 'isDisabled' : '',
    props?.floatingPlaceholder ? 'floatingPlaceholder' : '',
    `minH-${props?.minHeightTextarea}`,
    `maxH-${props?.maxHeightTextarea}`,
    `br-${props?.borderRadiusTextarea ?? '7'}`,
    `br-${props?.borderRadiusTextarea ?? '0'}`
  ]?.filter?.((v) => v);

  const handlerOnChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    props?.propsTextarea?.onChange?.(e);

    if (!refPre?.current) return;

    const value = e?.target?.value;
    refPre.current.textContent = `${value}.`;
  };

  return (
    <ContainerInputTextarea
      className={JoinClasses(`_InputTextarea`, ...classNames)}
    >
      {props?.showLabelTop || props?.isRequiredField ? (
        <div style={{ display: 'flex' }}>
          {props?.showLabelTop ? (
            <div className="InputTextarea_labelTop">
              {props?.labelTop ?? ''}
            </div>
          ) : null}

          {props?.isRequiredField ? (
            <div style={{ color: FORM_REQUIRED_FIELD_COLOR }}>*</div>
          ) : null}
        </div>
      ) : null}

      <div className="InputTextarea_textareaWrapper">
        <div className="InputTextarea_textareaWrapper_inner">
          <pre ref={refPre}>{`${props?.propsTextarea?.value || ''}.`}</pre>

          <textarea
            {...props?.propsTextarea}
            ref={refTextarea}
            id={idTextarea}
            spellCheck={false}
            placeholder=" "
            onChange={handlerOnChange}
          />

          {props?.propsTextarea?.placeholder ? (
            <label htmlFor={idTextarea}>
              {props?.propsTextarea?.placeholder}
            </label>
          ) : null}
        </div>
      </div>
    </ContainerInputTextarea>
  );
});

export namespace NInputTextarea {
  export type TTextarea = React.DetailedHTMLProps<
    React.TextareaHTMLAttributes<HTMLTextAreaElement>,
    HTMLTextAreaElement
  >;

  export type TStyleType = 'default';

  export type TStyleColor = 'background-c0f172a';

  export type TMinHeightTextarea = '100' | '150';

  export type TMaxHeightTextarea = '100' | '150' | '200' | '300';

  export type TBorderRadiusTextarea = '7' | '0';

  export type TProps = {
    propsTextarea: TTextarea;
    styleType?: TStyleType;
    styleColor?: TStyleColor;
    minHeightTextarea?: TMinHeightTextarea;
    maxHeightTextarea?: TMaxHeightTextarea;
    borderRadiusTextarea?: TBorderRadiusTextarea;
    labelTop?: React.ReactNode;
    msgError?: React.ReactNode;
    floatingPlaceholder?: boolean;
    isRequiredField?: boolean;

    /** show */
    showLabelTop?: boolean;
  };
}

const ContainerInputTextarea = styled.div`
  /**
  * to change or add new color add new type to TStyleColor ex: 'background-c-f422fd'
  * then create new file in styles ex: styles/background-c-f422fd.styles.ts
  * then copy all css from existing styles/background-c-f1f3f4.styles.ts to styles/background-c-f422fd.styles.ts
  * rename constants ex: CSSBackgroundC3b3e44 > CSSBackgroundCf422fd
  * in here depending on TStyleType add new condition &.background-c-f422fd like in &.background-c-f1f3f4
  *   and import new styles
  *
  * to change or add new styles add new type to TStyleType ex: 'newStyle'
  * then create new file in styles ex: styles/new-style.styles.ts
  * then copy all css from existing styles/default.styles.ts to styles/new-style.styles.ts
  * rename constants adding at the end NewStyle ex: CSSInputNewStyle, CSSInputFloatingPlaceholderNewStyle, ...
  * in here copy &.default styles and paste under
  * rename &.default to &.newStyle 
  * change all imports with new ones:
  *   ex: CSSInput > CSSInputNewStyle, CSSInputFloatingPlaceholder > CSSInputFloatingPlaceholderNewStyle, ....
  * then go and edit your styles as you want in styles/new-style.styles.ts
  * or if you really so lazy, you can edit styles/default.styles.ts, but it's not recommended
  *
  * To add extra heights, paddings, borderRadius and so on... you can just add extra code to corresponding styles
  * in styles/default.styles.ts
  * Also don't forget to add new styles in examples for this components.
  */

  &.default {
    ${CSSInputTextarea}
    ${CSSInputTextareaHeight}
    ${CSSInputTextareaBorderRadius}

    &.floatingPlaceholder {
      ${CSSInputTextareaFloatingPlaceholder}
    }

    &.background-c0f172a {
      ${CSSBackgroundC0F172A}
    }
  }
`;
