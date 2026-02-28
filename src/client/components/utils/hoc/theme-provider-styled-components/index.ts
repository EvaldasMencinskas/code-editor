import dynamic from 'next/dynamic';

import { NThemeProviderStyledComponents } from './theme-provider-styled-components';

export const ThemeProviderStyledComponents =
  dynamic<NThemeProviderStyledComponents.TProps>(
    import('./theme-provider-styled-components').then(
      (m) => m.ThemeProviderStyledComponents
    )
  );
