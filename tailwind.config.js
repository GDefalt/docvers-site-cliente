/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: 'class',
  content: ['./app/**/*.{ts,tsx}', './components/**/*.{ts,tsx}'],
  theme: {
    extend: {
          "colors": {
                "primary-container": "#3f51b5",
                "inverse-on-surface": "#eef0ff",
                "secondary": "#006b5f",
                "outline": "#757684",
                "inverse-surface": "#283044",
                "on-secondary-fixed-variant": "#005048",
                "primary-fixed": "#dee0ff",
                "on-background": "#131b2e",
                "on-error": "#ffffff",
                "surface-container-highest": "#dae2fd",
                "surface-variant": "#dae2fd",
                "on-secondary": "#ffffff",
                "tertiary-container": "#8f4700",
                "secondary-fixed-dim": "#4fdbc8",
                "on-primary-container": "#cacfff",
                "background": "#faf8ff",
                "secondary-fixed": "#71f8e4",
                "surface-bright": "#faf8ff",
                "outline-variant": "#c5c5d4",
                "on-secondary-container": "#006f64",
                "on-error-container": "#93000a",
                "on-secondary-fixed": "#00201c",
                "surface-dim": "#d2d9f4",
                "surface-container-lowest": "#ffffff",
                "on-tertiary": "#ffffff",
                "primary": "#24389c",
                "on-tertiary-fixed": "#301400",
                "on-primary": "#ffffff",
                "tertiary-fixed": "#ffdcc6",
                "tertiary-fixed-dim": "#ffb784",
                "surface-container": "#eaedff",
                "on-tertiary-fixed-variant": "#713700",
                "on-surface": "#131b2e",
                "surface-tint": "#4355b9",
                "on-primary-fixed-variant": "#293ca0",
                "secondary-container": "#6df5e1",
                "on-primary-fixed": "#00105c",
                "surface": "#faf8ff",
                "inverse-primary": "#bac3ff",
                "surface-container-high": "#e2e7ff",
                "error-container": "#ffdad6",
                "surface-container-low": "#f2f3ff",
                "on-tertiary-container": "#ffc7a2",
                "on-surface-variant": "#454652",
                "error": "#ba1a1a",
                "tertiary": "#6c3400",
                "primary-fixed-dim": "#bac3ff"
          },
          "borderRadius": {
                "DEFAULT": "0.25rem",
                "lg": "0.5rem",
                "xl": "0.75rem",
                "full": "9999px"
          },
          "spacing": {
                "space-lg": "1.5rem",
                "space-sm": "0.5rem",
                "gutter": "1.5rem",
                "margin": "1.5rem",
                "space-md": "1rem",
                "space-xs": "0.25rem",
                "space-xl": "2rem"
          },
          "fontFamily": {
                "headline-md": [
                      "Inter"
                ],
                "label-sm": [
                      "Inter"
                ],
                "body-md": [
                      "Inter"
                ],
                "body-sm": [
                      "Inter"
                ],
                "headline-lg-mobile": [
                      "Inter"
                ],
                "title-md": [
                      "Inter"
                ],
                "label-lg": [
                      "Inter"
                ],
                "headline-sm": [
                      "Inter"
                ],
                "body-lg": [
                      "Inter"
                ],
                "label-md": [
                      "Inter"
                ],
                "headline-lg": [
                      "Inter"
                ],
                "title-lg": [
                      "Inter"
                ]
          },
          "fontSize": {
                "headline-md": [
                      "24px",
                      {
                            "lineHeight": "32px",
                            "letterSpacing": "-0.015em",
                            "fontWeight": "600"
                      }
                ],
                "label-sm": [
                      "11px",
                      {
                            "lineHeight": "16px",
                            "letterSpacing": "0.02em",
                            "fontWeight": "600"
                      }
                ],
                "body-md": [
                      "14px",
                      {
                            "lineHeight": "20px",
                            "fontWeight": "400"
                      }
                ],
                "body-sm": [
                      "13px",
                      {
                            "lineHeight": "18px",
                            "fontWeight": "400"
                      }
                ],
                "headline-lg-mobile": [
                      "26px",
                      {
                            "lineHeight": "34px",
                            "letterSpacing": "-0.02em",
                            "fontWeight": "700"
                      }
                ],
                "title-md": [
                      "16px",
                      {
                            "lineHeight": "24px",
                            "fontWeight": "600"
                      }
                ],
                "label-lg": [
                      "14px",
                      {
                            "lineHeight": "20px",
                            "fontWeight": "500"
                      }
                ],
                "headline-sm": [
                      "20px",
                      {
                            "lineHeight": "28px",
                            "letterSpacing": "-0.01em",
                            "fontWeight": "600"
                      }
                ],
                "body-lg": [
                      "16px",
                      {
                            "lineHeight": "24px",
                            "fontWeight": "400"
                      }
                ],
                "label-md": [
                      "12px",
                      {
                            "lineHeight": "16px",
                            "letterSpacing": "0.01em",
                            "fontWeight": "500"
                      }
                ],
                "headline-lg": [
                      "32px",
                      {
                            "lineHeight": "40px",
                            "letterSpacing": "-0.02em",
                            "fontWeight": "700"
                      }
                ],
                "title-lg": [
                      "18px",
                      {
                            "lineHeight": "26px",
                            "fontWeight": "600"
                      }
                ]
          }
    }
  },
  plugins: [require('@tailwindcss/forms'), require('@tailwindcss/container-queries')],
};
