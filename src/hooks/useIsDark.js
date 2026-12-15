import { useColorScheme } from "@mui/material/styles";

// Hazırda gecə rejimi açıqdırmı ("system" seçilibsə, cihazın ayarına baxır)
export default function useIsDark() {
  const { mode, systemMode } = useColorScheme();
  return (mode === "system" ? systemMode : mode) === "dark";
}
