// Preload all fonts to prevent FOUT (Flash of Unstyled Text)
// Open Sans - Primary font (used throughout the app)
const FontsOpenSansLinks = [
  { from: '/fonts/open-sans/open-sans-light.ttf' },
  { from: '/fonts/open-sans/open-sans-light-italic.ttf' },
  { from: '/fonts/open-sans/open-sans-regular.ttf' },
  { from: '/fonts/open-sans/open-sans-italic.ttf' },
  { from: '/fonts/open-sans/open-sans-medium.ttf' },
  { from: '/fonts/open-sans/open-sans-medium-italic.ttf' },
  { from: '/fonts/open-sans/open-sans-semi-bold.ttf' },
  { from: '/fonts/open-sans/open-sans-semi-bold-italic.ttf' },
  { from: '/fonts/open-sans/open-sans-bold.ttf' },
  { from: '/fonts/open-sans/open-sans-bold-italic.ttf' },
  { from: '/fonts/open-sans/open-sans-extra-bold.ttf' },
  { from: '/fonts/open-sans/open-sans-extra-bold-italic.ttf' }
];

// Lato - Used in buttons
const FontsLatoLinks = [
  { from: '/fonts/Lato/lato-regular.ttf' },
  { from: '/fonts/Lato/Lato-Bold.ttf' }
];

export const FontsLinksArr = [...FontsOpenSansLinks, ...FontsLatoLinks];
