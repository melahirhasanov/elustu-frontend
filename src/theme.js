import { createTheme } from "@mui/material/styles";

// Rəng palitrası: tünd yaşıl (əsas), lent metr sarısı (vurğu), neytral yaşılımtıl boz fon.
// Gündüz və gecə rejimi CSS dəyişənləri ilə işləyir; "surface.*" hər iki rejimdə uyğun fonlardır.
// surface.brand: üzərində ağ mətn olan bütöv yaşıl sahə; surface.star: ağ fonda seçilən ulduz rəngi.
const INK = "#16211E";

const light = {
  primary: { main: "#0B4F45", light: "#2F7D6E", dark: "#083B34", contrastText: "#FFFFFF" },
  secondary: { main: "#FFC21A", light: "#FFD766", dark: "#8A5A00", contrastText: INK },
  success: { main: "#1E7B45" },
  error: { main: "#C62F2F" },
  background: { default: "#F4F5F3", paper: "#FFFFFF" },
  text: { primary: INK, secondary: "#56625E" },
  divider: "#DDE1DD",
  surface: { subtle: "#ECEEEB", tint: "#E8F0ED", warm: "#FFF6DA", danger: "#FDEEEC", muted: "#D5DAD6", brand: "#0B4F45", star: "#C08000", glass: "rgba(255,255,255,.94)", veil: "rgba(236,238,235,.78)" },
};

const dark = {
  primary: { main: "#7FCDB9", light: "#A3DDCE", dark: "#4E9F8C", contrastText: "#0A2620" },
  secondary: { main: "#FFC21A", light: "#FFD766", dark: "#FFC21A", contrastText: INK },
  success: { main: "#6CCB8F" },
  error: { main: "#F08A80" },
  background: { default: "#101716", paper: "#18211F" },
  text: { primary: "#E9EEEB", secondary: "#A3B0AB" },
  divider: "#2C3835",
  surface: { subtle: "#212C29", tint: "#1B322C", warm: "#3A3014", danger: "#3A1F1E", muted: "#3A4743", brand: "#0B4F45", star: "#FFC21A", glass: "rgba(24,33,31,.94)", veil: "rgba(10,15,14,.74)" },
};

const theme = createTheme({
  cssVariables: { colorSchemeSelector: "data-mui-color-scheme" },
  colorSchemes: { light: { palette: light }, dark: { palette: dark } },
  // sx-də borderRadius bu ədədə vurulur: 2 = 8px (düymə, sahə), 3 = 12px (kart), 4 = 16px (pəncərə)
  shape: { borderRadius: 4 },
  typography: {
    fontFamily: '"Onest", system-ui, -apple-system, "Segoe UI", Roboto, sans-serif',
    h1: { fontWeight: 700, letterSpacing: "-0.025em" },
    h2: { fontWeight: 700, letterSpacing: "-0.025em" },
    h3: { fontWeight: 700, letterSpacing: "-0.02em" },
    h4: { fontWeight: 700, letterSpacing: "-0.02em" },
    h5: { fontWeight: 600, letterSpacing: "-0.01em" },
    h6: { fontWeight: 600 },
    subtitle1: { fontWeight: 600 },
    button: { textTransform: "none", fontWeight: 600 },
  },
  components: {
    MuiCssBaseline: {
      styleOverrides: {
        "::selection": { backgroundColor: "rgba(255,194,26,.4)" },
        // Hərəkəti azaltmağı seçən istifadəçilər üçün
        "@media (prefers-reduced-motion: reduce)": { "*, *::before, *::after": { animationDuration: ".01ms !important", transitionDuration: ".01ms !important", scrollBehavior: "auto !important" } },
      },
    },
    MuiButton: {
      defaultProps: { disableElevation: true },
      styleOverrides: {
        root: { borderRadius: 8, paddingInline: 18, transition: "background-color .15s, transform .12s, border-color .15s", "&:active": { transform: "scale(.98)" } },
        sizeLarge: { paddingBlock: 12, fontSize: "1rem" },
        containedSecondary: { "&:hover": { backgroundColor: "#F2B200" } },
        // Gecə rejimində düymə açıq rəngdədir: üstünə gələndə tündləşsə yazı oxunmur
        containedPrimary: ({ theme: t }) => t.applyStyles("dark", { "&:hover": { backgroundColor: t.vars.palette.primary.light } }),
      },
    },
    MuiCard: {
      defaultProps: { elevation: 0 },
      styleOverrides: { root: ({ theme: t }) => ({ border: `1px solid ${t.vars.palette.divider}`, borderRadius: 12, transition: "border-color .15s, box-shadow .2s, transform .15s" }) },
    },
    MuiPaper: { styleOverrides: { root: { backgroundImage: "none" }, rounded: { borderRadius: 12 } } },
    MuiDialog: { styleOverrides: { paper: ({ ownerState }) => (ownerState.fullScreen ? {} : { borderRadius: 16 }) } },
    MuiSkeleton: { styleOverrides: { rounded: { borderRadius: 12 } } },
    MuiToggleButton: { styleOverrides: { root: { borderRadius: 8, textTransform: "none" } } },
    MuiTooltip: { styleOverrides: { tooltip: { borderRadius: 6 } } },
    MuiTextField: { defaultProps: { fullWidth: true } },
    MuiOutlinedInput: { styleOverrides: { root: ({ theme: t }) => ({ borderRadius: 8, backgroundColor: t.vars.palette.background.paper }) } },
    MuiChip: { styleOverrides: { root: { fontWeight: 500 } } },
    MuiTab: { styleOverrides: { root: { textTransform: "none", fontWeight: 600 } } },
    MuiAppBar: { defaultProps: { elevation: 0, color: "inherit" } },
  },
});

export default theme;
