import { Box } from "@mui/material";
import { initials } from "../UserAvatar";
import { formatDistance } from "./mapUtils";

// Xəritədəki usta pin-i: şəkil və ya baş hərflər, məsafə yazısı. Seçiləndə böyüyür və sarı olur, nümunə profil boz qalır
export default function MasterPin({ master, selected, online, distance }) {
  const dist = distance != null && isFinite(distance) ? formatDistance(distance) : null;
  const size = selected ? 52 : 42;
  return (
    <Box
      sx={{
        position: "relative",
        cursor: "pointer",
        transform: selected ? "translateY(-4px)" : "none",
        transition: "transform .15s",
        filter: "drop-shadow(0 4px 8px rgba(16,28,24,.3))",
        "&:hover": { transform: "translateY(-3px)" },
      }}
    >
      <Box
        sx={{
          width: size,
          height: size,
          borderRadius: "50%",
          bgcolor: selected ? "secondary.main" : master.isDemo ? "surface.muted" : "primary.main",
          color: selected ? "#16211E" : master.isDemo ? "text.primary" : "primary.contrastText",
          border: "3px solid #fff",
          display: "grid",
          placeItems: "center",
          fontWeight: 700,
          fontSize: size * 0.34,
          transition: "all .15s",
        }}
      >
        {master.profileImage ? (
          <Box component="img" src={master.profileImage} alt="" sx={{ width: "100%", height: "100%", borderRadius: "50%", objectFit: "cover" }} />
        ) : (
          initials(`${master.name} ${master.surname}`)
        )}
      </Box>
      {/* Aşağı ox */}
      <Box sx={{ width: 0, height: 0, mx: "auto", mt: "-2px", borderLeft: "7px solid transparent", borderRight: "7px solid transparent", borderTop: "9px solid #fff" }} />
      {dist && (
        <Box
          sx={{
            position: "absolute", top: "100%", left: "50%", transform: "translateX(-50%)", mt: 0.25,
            px: 0.75, py: 0.1, borderRadius: 99, whiteSpace: "nowrap",
            bgcolor: selected ? "secondary.main" : "background.paper", color: selected ? "#16211E" : "text.primary",
            fontSize: 11, fontWeight: 700, boxShadow: "0 1px 3px rgba(16,28,24,.25)",
          }}
        >
          {dist}
        </Box>
      )}
      {online && (
        <Box sx={{ position: "absolute", left: 0, top: 0, width: 12, height: 12, borderRadius: "50%", bgcolor: "success.main", border: "2px solid #fff" }} />
      )}
    </Box>
  );
}
