/* eslint-disable prefer-destructuring */
/* eslint-disable prettier/prettier */

// ==========================================
// ENVIRONMENT VARIABLES
// ==========================================
export const NODE_ENV = process.env.NODE_ENV;
export const SITE_URL = process.env.SITE_URL;
export const TARGET = process.env.TARGET || '';

export const IS_DEV = NODE_ENV === 'development';
export const IS_STAGING = process.env.IS_STAGING === '1';
export const IS_PROD = NODE_ENV === 'production';

export const DEV_TOOLS = true;

// ==========================================
// LAYOUT CONSTANTS
// ==========================================
export const LAYOUT_WIDTH = 1400;
export const PAGE_PADDING_SIDE_DESKTOP = 90;
export const PAGE_PADDING_SIDE_TABLET = 30;
export const PAGE_PADDING_SIDE_MOBILE = 15;

// ==========================================
// DOM IDs
// ==========================================
export const ID_LAYOUT = `__Layout`;
export const ID_MAIN = `__Main`;

// ==========================================
// CSS CLASS NAME PREFIXES
// ==========================================
export const CLASS_NAME_LAYOUT = `__Layout__`;

export const CLASS_NAME_MAIN = `__Main__`;
export const CLASS_NAME_MAIN_INNER = `__Main_inner__`;
export const CLASS_NAME_MAIN_INNER_INNER = `__Main_inner_inner__`;

// ==========================================
// FORM STYLING
// ==========================================
export const FORM_REQUIRED_FIELD_COLOR = '#3d3d3d';
export const FORM_FIELD_ERROR_BORDER_COLOR = '#d32f2f';
