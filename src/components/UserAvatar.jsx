import { Avatar } from "@mui/material";

// Adın baş hərflərindən avatar; rəng addan sabit seçilir ki, eyni adam həmişə eyni rəngdə görünsün
const COLORS = ["#0B4F45", "#2B5D7D", "#7A4B1E", "#8A3B32", "#4A5B2A", "#4F4A45", "#1F6B5C", "#6B3A52"];

export function initials(name = "") {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  return (parts[0][0] + (parts[1]?.[0] || "")).toUpperCase();
}

function colorFor(name = "") {
  let hash = 0;
  for (const ch of name) hash = (hash * 31 + ch.charCodeAt(0)) >>> 0;
  return COLORS[hash % COLORS.length];
}

export default function UserAvatar({ name = "", src, size = 40, sx, ...props }) {
  return (
    <Avatar
      src={src || undefined}
      alt={name}
      sx={{
        width: size,
        height: size,
        fontSize: size * 0.4,
        fontWeight: 700,
        bgcolor: colorFor(name),
        color: "#fff",
        ...sx,
      }}
      {...props}
    >
      {initials(name)}
    </Avatar>
  );
}
