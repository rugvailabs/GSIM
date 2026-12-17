import {defineTheme} from '@astryxdesign/core/theme';
import {neutralTheme} from '@astryxdesign/theme-neutral';

// Tokens extracted/derived from images/logo-gsim.png — see /DESIGN.md.
export const gsimTheme = defineTheme({
  name: 'gsim',
  extends: neutralTheme,
  typography: {
    heading: {family: 'var(--font-archivo)', fallbacks: '-apple-system, sans-serif'},
    body: {family: 'var(--font-plex-sans)', fallbacks: '-apple-system, sans-serif'},
  },
  radius: {base: 2, multiplier: 0.5},
  tokens: {
    '--color-accent': ['#F9AB10', '#F9AB10'],
    '--color-on-accent': ['#01295B', '#01295B'],
    '--color-text-accent': ['#B5790B', '#F9AB10'],
    '--color-icon-accent': ['#B5790B', '#F9AB10'],
    '--color-background-inverted': ['#01295B', '#01295B'],
    '--color-background-body': ['#F6F3EC', '#081C33'],
    '--color-background-surface': ['#FFFFFF', '#0E2440'],
    '--color-background-card': ['#FFFFFF', '#0E2440'],
    '--color-background-muted': ['#E7E1D4', '#11274A'],
    '--color-text-primary': ['#23272B', '#F6F3EC'],
    '--color-text-secondary': ['#5F5A4C', '#B9C3CE'],
  },
  components: {
    button: {
      base: {
        borderRadius: '0px',
        textTransform: 'uppercase',
        letterSpacing: '0.08em',
        fontWeight: '600',
        boxShadow: 'none',
      },
      'variant:primary': {
        backgroundColor: '#F9AB10',
        color: '#01295B',
      },
      'variant:secondary': {
        backgroundColor: 'transparent',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'currentColor',
        boxShadow: 'none',
      },
      // shortcut: hardcoded white, only used over dark photography (Hero).
      // Upgrade to a surface-aware (onDark/onLight) token if a secondary
      // button is ever needed on a light section too.
      'variant:inverted': {
        backgroundColor: 'transparent',
        borderWidth: '1px',
        borderStyle: 'solid',
        borderColor: 'rgba(255,255,255,0.55)',
        color: '#FFFFFF',
        boxShadow: 'none',
      },
    },
    'top-nav': {
      base: {
        backgroundColor: 'transparent',
        boxShadow: 'none',
        borderWidth: '0px',
      },
    },
    'top-nav-item': {
      base: {
        textTransform: 'uppercase',
        letterSpacing: '0.06em',
        fontWeight: '500',
        fontSize: '0.8125rem',
        borderRadius: '0px',
        backgroundColor: 'transparent',
        boxShadow: 'inset 0 -2px 0 0 transparent',
        transition: 'box-shadow 200ms ease, color 200ms ease',
      },
      selected: {
        backgroundColor: 'transparent',
        color: '#01295B',
        boxShadow: 'inset 0 -2px 0 0 #F9AB10',
      },
    },
  },
});

export const colorModes = ['light'];
