import type { CSSProperties } from 'react';

/** Demora para escalonar animaciones: style={delay(120)}. */
export const delay = (ms: number) => ({ '--delay': `${ms}ms` }) as CSSProperties;
