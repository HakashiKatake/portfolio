export const WEB_THEME = {
  pageBg: "#0a1628",
  surface: "#164e63",
  panel: "#0c4a6e",
  panelAlt: "#075985",
  border: "#06b6d4",
  text: "#e0f2fe",
  muted: "#22d3ee",
  shadow: "#164e63",
  buttonPrimaryBg: "#0891b2",
  buttonSecondaryBg: "#0c4a6e",
  buttonText: "#f0fdfa",
  buttonShadow: "#083344",
  bubbleBg: "#155e75",
} as const;

export const WEB_CARD_PROPS = {
  bg: WEB_THEME.panel,
  textColor: WEB_THEME.text,
  borderColor: WEB_THEME.border,
  shadowColor: WEB_THEME.shadow,
} as const;
