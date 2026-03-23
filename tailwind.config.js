/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./layout/**/*.liquid",
    "./sections/**/*.liquid",
    "./snippets/**/*.liquid",
    "./templates/**/*.liquid"
  ],
   theme: {
        extend: {
          colors: {
            "surface-dim": "#d4d5d1",
            "surface-variant": "#ddddd9",
            "on-surface": "#2e2f2d",
            "on-error-container": "#510017",
            "on-background": "#2e2f2d",
            "secondary-fixed": "#f5ce53",
            "error": "#b41340",
            "error-dim": "#a70138",
            "on-tertiary-container": "#633323",
            "outline": "#767775",
            "tertiary-fixed-dim": "#eea893",
            "surface": "#f7f6f3",
            "on-tertiary-fixed-variant": "#6e3c2b",
            "on-secondary-fixed": "#413200",
            "primary": "#9b3c36",
            "secondary": "#705900",
            "tertiary-fixed": "#fdb5a0",
            "primary-container": "#fc867c",
            "on-primary-fixed-variant": "#651412",
            "tertiary-dim": "#764231",
            "error-container": "#f74b6d",
            "on-secondary": "#fff1d4",
            "inverse-primary": "#fc867c",
            "primary-fixed-dim": "#ec7a70",
            "background": "#f7f6f3",
            "on-secondary-fixed-variant": "#634e00",
            "on-primary-fixed": "#230001",
            "tertiary": "#844d3c",
            "on-primary-container": "#580a0a",
            "surface-bright": "#f7f6f3",
            "on-surface-variant": "#5b5c5a",
            "secondary-fixed-dim": "#e6c047",
            "primary-dim": "#8c312c",
            "on-error": "#ffefef",
            "surface-container-lowest": "#ffffff",
            "surface-tint": "#9b3c36",
            "inverse-on-surface": "#9d9d9a",
            "primary-fixed": "#fc867c",
            "secondary-container": "#f5ce53",
            "outline-variant": "#adadab",
            "on-tertiary-fixed": "#4a1f11",
            "surface-container-highest": "#dbd8d4",
            "surface-container": "#e8e8e5",
            "on-primary": "#ffefed",
            "on-secondary-container": "#584500",
            "surface-container-high": "#e3e3df",
            "on-tertiary": "#ffefeb",
            "tertiary-container": "#fdb5a0",
            "inverse-surface": "#0d0f0d",
            "surface-container-low": "#f1f1ee",
            "secondary-dim": "#624d00"
          },
      fontFamily: {
        headline: ["Noto Serif"],
        body: ["Manrope"],
        label: ["Manrope"]
      }
    }
  },
  plugins: []
}

