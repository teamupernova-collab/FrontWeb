import { createTheme } from "@mui/material/styles";

const theme = createTheme({
  palette: {
    primary: {
      main: "#787576", // color primario
    },
    secondary: {
      main: "#ebe0cf", // color secundario personalizado
    },
    extra: {
      main: "#f44f4f", // tu nuevo color
      contrastText: "#fff",
    },
  },
});

declare module "@mui/material/styles" {
  interface Palette {
    extra: Palette["primary"];
  }
  interface PaletteOptions {
    extra?: PaletteOptions["primary"];
  }
}

export default theme;