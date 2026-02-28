import { useDispatch } from 'react-redux';

export {};

export type { NextRouter } from 'next/router';

export type TDispatch = ReturnType<typeof useDispatch>;

export type TOperatingSystem = 'web' | 'android' | 'winMobile' | 'iOS';

export type TSelect<V = number, LS = string, D = G.Ignored, B = boolean> = {
  value: V;
  label: React.ReactNode;
  valueBoolean?: B;
  labelString?: LS;
  data?: D;
};

export type TLink = {
  to: string;
  route: string;
  label: string;
  icon?: React.ReactNode;
  isDisabled?: boolean;
  activeRoutes?: string[];
  count?: number;
};
