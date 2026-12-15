import { Box } from "@mui/material";

const CM = 80; // bir "santimetr" ekranda neçə piksel tutur
const COUNT = 48; // geniş ekranlara da çatsın

// Əlüstü-nün bəzək elementi: lent metr. Heç bir məlumat daşımır, ekran oxuyucudan gizlidir.
export default function TapeMeasure({ height = 30 }) {
  return (
    <Box aria-hidden="true" sx={{ height, overflow: "hidden", bgcolor: "secondary.main", color: "secondary.contrastText" }}>
      <svg width={CM * COUNT} height={height} style={{ display: "block" }}>
        {Array.from({ length: COUNT * 10 }, (_, i) => (
          <line key={i} x1={i * (CM / 10) + 0.5} x2={i * (CM / 10) + 0.5} y1="0" y2={i % 10 === 0 ? height : i % 5 === 0 ? 13 : 8} stroke="currentColor" strokeWidth="1" />
        ))}
        {Array.from({ length: COUNT }, (_, i) => (
          <text key={i} x={i * CM + 6} y={height - 5} fontSize="13" fontWeight="600" fill="currentColor">{i + 1}</text>
        ))}
      </svg>
    </Box>
  );
}
