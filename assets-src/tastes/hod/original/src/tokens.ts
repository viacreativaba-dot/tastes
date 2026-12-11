import raw from '@pastetaste/hod/tokens.json';
import { compile } from '@pastetaste/dtcg';

/**
 * hod's design tokens, compiled from tokens.json at build time. Edit tokens.json to re-brand.
 * The page applies `cssVars` as an inline style on its root element; .hd in the CSS reads them
 * with the original value as fallback, so nothing changes if a token is deleted.
 */
const compiled = compile(raw as Record<string, unknown>, 'hd');

/** CSS custom properties (--hd-color-…, --hd-font-…), applied on the page root. */
export const cssVars = compiled.cssVars;
