import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Provider } from "react-redux";
import { CssBaseline, ThemeProvider } from "@mui/material";
import App from "./App.jsx";
import store from "./store";
import theme from "./theme";
import CallProvider from "./calls/CallProvider";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <Provider store={store}>
      {/* noSsr: rejim ilk renderdə bəlli olsun, yoxsa gecə xəritəsi əvvəl gündüz üslubunu yükləyir */}
      <ThemeProvider theme={theme} defaultMode="system" noSsr>
        <CssBaseline enableColorScheme />
        <BrowserRouter>
          <CallProvider>
            <App />
          </CallProvider>
        </BrowserRouter>
      </ThemeProvider>
    </Provider>
  </StrictMode>
);
