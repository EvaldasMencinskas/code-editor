/* eslint-disable @typescript-eslint/no-use-before-define */
import { EBreakpoint } from '@gTypes/client/enum-client';
import { BaseThemedCssFunction, css } from 'styled-components';

interface IBreakpoint {
  min?: number | null;
  max?: number | null;
}
interface IDefaultBreakpoint extends IBreakpoint {
  breakpoint: EBreakpoint;
}

export const BREAKPOINTS: IDefaultBreakpoint[] = [
  { breakpoint: EBreakpoint.ExtraSmall, min: null, max: 575 },
  { breakpoint: EBreakpoint.Small, min: 576, max: 768 },
  { breakpoint: EBreakpoint.Tablet, min: 769, max: 1024 },
  { breakpoint: EBreakpoint.Medium, min: 1025, max: 1280 },
  { breakpoint: EBreakpoint.Large, min: 1281, max: 1600 },
  { breakpoint: EBreakpoint.ExtraLarge, min: 1601, max: null }
];

export const BreakpointsDict = {
  extraSmall: { breakpoint: EBreakpoint.ExtraSmall, min: null, max: 575 },
  small: { breakpoint: EBreakpoint.Small, min: 576, max: 768 },
  tablet: { breakpoint: EBreakpoint.Tablet, min: 769, max: 1024 },
  medium: { breakpoint: EBreakpoint.Medium, min: 1025, max: 1280 },
  large: { breakpoint: EBreakpoint.Large, min: 1281, max: 1600 },
  extraLarge: { breakpoint: EBreakpoint.ExtraLarge, min: 1601, max: null }
};

const MinMaxMediaCss =
  ({ min, max }: IBreakpoint): BaseThemedCssFunction<any> =>
  (first: any, ...interpolations: any[]) => {
    if (!min || !max) {
      throw new Error('Exact media creator must get both min and max values');
    }
    return css`
      @media ${`(min-width: ${min}px) and (max-width: ${max}px)`} {
        ${(css as any)(first, ...interpolations)};
      }
    `;
  };

const MinMediaCss =
  ({ min }: IBreakpoint): BaseThemedCssFunction<any> =>
  (first: any, ...interpolations: any[]) => {
    if (!min) {
      throw new Error('Min media creator must get min value');
    }
    return css`
      @media ${`(min-width: ${min}px)`} {
        ${(css as any)(first, ...interpolations)};
      }
    `;
  };

const MaxMediaCss =
  ({ max }: IBreakpoint): BaseThemedCssFunction<any> =>
  (first: any, ...interpolations: any[]) => {
    if (!max) {
      throw new Error('Max media creator must get max value');
    }
    return css`
      @media ${`(max-width: ${max}px)`} {
        ${(css as any)(first, ...interpolations)};
      }
    `;
  };

const CreateMediaCss =
  (mode: 'exact' | 'min' | 'max') => (breakpoint: EBreakpoint) => {
    const result = BREAKPOINTS.find((point) => point.breakpoint === breakpoint);

    if (!result) {
      throw new Error(
        `Failed to match breakpoint ${breakpoint}, make sure you pass correct enum value`
      );
    }

    const { max, min } = result;

    if (mode === 'min') {
      if (!min) {
        throw new Error(
          `Breakpoint "${result.breakpoint}" cannot be used with "min" mode`
        );
      }

      return MinMediaCss(result);
    }

    if (mode === 'max') {
      if (!max) {
        throw new Error(
          `Breakpoint "${result.breakpoint}" cannot be used with "max" mode`
        );
      }

      return MaxMediaCss(result);
    }

    if (min && !max) {
      return MinMediaCss(result);
    }

    if (!min && max) {
      return MaxMediaCss(result);
    }

    return MinMaxMediaCss(result);
  };

const CreateExactMediaCss = CreateMediaCss('exact');
const CreateMinMediaCss = CreateMediaCss('min');
const CreateMaxMediaCss = CreateMediaCss('max');

export const Media = {
  xs: CreateExactMediaCss(EBreakpoint.ExtraSmall),
  sm: CreateExactMediaCss(EBreakpoint.Small),
  tablet: CreateExactMediaCss(EBreakpoint.Tablet),
  md: CreateExactMediaCss(EBreakpoint.Medium),
  lg: CreateExactMediaCss(EBreakpoint.Large),
  xlg: CreateExactMediaCss(EBreakpoint.ExtraLarge),
  custom: (breakpoint: { min: number; max: number }) =>
    MinMaxMediaCss(breakpoint as any),
  min: {
    sm: CreateMinMediaCss(EBreakpoint.Small),
    tablet: CreateMinMediaCss(EBreakpoint.Tablet),
    md: CreateMinMediaCss(EBreakpoint.Medium),
    lg: CreateMinMediaCss(EBreakpoint.Large),
    xlg: CreateMinMediaCss(EBreakpoint.ExtraLarge),
    custom: (min: number) => MinMediaCss({ min })
  },
  max: {
    xs: CreateMaxMediaCss(EBreakpoint.ExtraSmall),
    sm: CreateMaxMediaCss(EBreakpoint.Small),
    tablet: CreateMaxMediaCss(EBreakpoint.Tablet),
    md: CreateMaxMediaCss(EBreakpoint.Medium),
    lg: CreateMaxMediaCss(EBreakpoint.Large),
    custom: (max: number) => MaxMediaCss({ max })
  }
};

/** Media with already applied transformation */
export const med = {
  xs: _(Media.xs),
  sm: _(Media.sm),
  tablet: _(Media.tablet),
  md: _(Media.md),
  lg: _(Media.lg),
  xlg: _(Media.xlg),
  custom: (...args: Parameters<(typeof Media)['custom']>) =>
    _(Media.custom(...args)),
  min: {
    sm: _(Media.min.sm),
    tablet: _(Media.min.tablet),
    md: _(Media.min.md),
    lg: _(Media.min.lg),
    xlg: _(Media.min.xlg),
    custom: (...args: Parameters<(typeof Media)['min']['custom']>) =>
      _(Media.min.custom(...args))
  },
  max: {
    xs: _(Media.max.xs),
    sm: _(Media.max.sm),
    tablet: _(Media.max.tablet),
    md: _(Media.max.md),
    lg: _(Media.max.lg),
    custom: (...args: Parameters<(typeof Media)['max']['custom']>) =>
      _(Media.max.custom(...args))
  }
};
export function _(m: BaseThemedCssFunction<any>): any {
  return m``.slice(0, 2);
}

export const MatchBreakpoint = ({
  min,
  max
}: {
  min: number | null;
  max: number | null;
}): boolean => {
  if (min && max) {
    return window.matchMedia(`(min-width: ${min}px) and (max-width: ${max}px)`)
      .matches;
  }

  if (min && !max) {
    return window.matchMedia(`(min-width: ${min}px)`).matches;
  }

  if (!min && max) {
    return window.matchMedia(`(max-width: ${max}px)`).matches;
  }

  console.error('`min` or `max` was not provided to match breakpoint', {
    min,
    max
  });

  return false;
};

export const GetBreakpoint = (): EBreakpoint => {
  const result = BREAKPOINTS.find((point: any) => MatchBreakpoint(point));

  if (!result) {
    console.error(
      'Failed to detect device breakpoint, fallbacking to extra small'
    );

    return EBreakpoint.ExtraSmall;
  }

  return result.breakpoint;
};
