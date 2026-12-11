import raw from '@pastetaste/aveline/tokens.json';
import { compile } from '@pastetaste/dtcg';

/**
 * Vedra's design tokens, compiled from tokens.json at build time. Edit tokens.json to re-brand.
 * The page applies `cssVars` as an inline style on its root element; .vd in the CSS reads them
 * with the original value as fallback, so nothing changes if a token is deleted.
 */
const compiled = compile(raw as Record<string, unknown>, 'vd');

/** CSS custom properties (--vd-color-…, --vd-font-…), applied on the page root. */
export const cssVars = compiled.cssVars;
