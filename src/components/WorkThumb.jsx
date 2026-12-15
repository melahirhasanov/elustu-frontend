import { useState } from "react";
import { Box } from "@mui/material";
import PlayCircleIcon from "@mui/icons-material/PlayCircle";
import HideImageOutlinedIcon from "@mui/icons-material/HideImageOutlined";
import { isVideoMedia, thumbUrl } from "../utils/media";

// Görülmüş işin kiçik şəkli; videoda oynatma nişanı. Şəkil açılmasa neytral nişan qalır.
export default function WorkThumb({ work, width = 240, height = 180, sx }) {
  const [broken, setBroken] = useState(false);
  const src = thumbUrl(work, width, height);

  return (
    <Box sx={{ position: "relative", overflow: "hidden", aspectRatio: "4 / 3", borderRadius: 2, bgcolor: "surface.subtle", color: "text.secondary", display: "grid", placeItems: "center", ...sx }}>
      {src && !broken ? (
        <Box component="img" src={src} alt={work.title || "Görülmüş iş"} loading="lazy" onError={() => setBroken(true)}
          sx={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }} />
      ) : (
        !isVideoMedia(work) && <HideImageOutlinedIcon titleAccess="Şəkil açılmadı" />
      )}
      {isVideoMedia(work) && (
        <PlayCircleIcon titleAccess="Video" sx={{ position: "relative", fontSize: 40, color: "#fff", filter: "drop-shadow(0 1px 4px rgba(0,0,0,.6))" }} />
      )}
    </Box>
  );
}
