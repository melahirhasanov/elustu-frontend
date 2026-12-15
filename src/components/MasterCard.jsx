import { Box, Button, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import DemoChip from "./DemoChip";
import UserAvatar from "./UserAvatar";
import RatingBadge from "./RatingBadge";
import WorkThumb from "./WorkThumb";
import { formatDistance } from "./map/mapUtils";
import { masterFacts, masterStatus } from "../utils/masters";

// Siyahıda bir usta: solda kim olduğu, sağda gördüyü işlər. Bütün sətir profilə aparır.
export default function MasterCard({ master, distance }) {
  const fullName = `${master.name} ${master.surname}`;
  const place = [master.category, master.city, formatDistance(distance)].filter(Boolean).join(" · ");
  const facts = masterFacts(master).join(" · ");
  const status = master.isDemo ? null : masterStatus(master);
  const works = master.works || [];

  return (
    <Box
      component="article"
      sx={{
        position: "relative", display: "flex", flexDirection: { xs: "column", md: "row" }, alignItems: { md: "center" }, gap: { xs: 2, md: 3 },
        p: { xs: 2, md: 2.5 }, border: 1, borderColor: "divider", borderRadius: 3, bgcolor: "background.paper",
        "&:hover": { borderColor: "primary.main" },
        "&:focus-within": { borderColor: "primary.main" },
      }}
    >
      <Stack direction="row" spacing={2} sx={{ flex: 1, minWidth: 0 }}>
        <UserAvatar name={fullName} src={master.profileImage} size={64} />
        <Box sx={{ minWidth: 0, flex: 1 }}>
          <Typography component="h2" sx={{ fontSize: 18, fontWeight: 600, lineHeight: 1.3, overflowWrap: "anywhere" }}>
            <Box component={RouterLink} to={`/usta/${master._id}`} sx={{ color: "inherit", textDecoration: "none", "&::after": { content: '""', position: "absolute", inset: 0, borderRadius: "inherit" } }}>
              {fullName}
            </Box>
          </Typography>
          <Typography variant="body2" color="text.secondary">{place}</Typography>
          <Stack direction="row" alignItems="center" flexWrap="wrap" useFlexGap sx={{ mt: 0.75, columnGap: 1.5, rowGap: 0.25 }}>
            {master.isDemo ? <Box sx={{ position: "relative", zIndex: 1 }}><DemoChip /></Box> : <RatingBadge master={master} />}
            {facts && <Typography variant="body2">{facts}</Typography>}
          </Stack>
          {status && <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>{status}</Typography>}
          {master.bio && !master.isDemo && (
            <Typography variant="body2" color="text.secondary" sx={{ mt: 1, maxWidth: 560, display: "-webkit-box", WebkitLineClamp: 2, WebkitBoxOrient: "vertical", overflow: "hidden" }}>
              {master.bio}
            </Typography>
          )}
        </Box>
      </Stack>

      {works.length > 0 && (
        <Box sx={{ display: "grid", gridTemplateColumns: { xs: "repeat(3, 1fr)", md: `repeat(${works.length}, 132px)` }, gap: 1, flexShrink: 0 }}>
          {works.map((w) => <WorkThumb key={w.media} work={w} width={132} height={99} />)}
        </Box>
      )}

      {!master.isDemo && (
        <Button component={RouterLink} to={`/mesajlar?usta=${master._id}`} variant="outlined" sx={{ position: "relative", zIndex: 1, flexShrink: 0 }}>
          Mesaj yaz
        </Button>
      )}
    </Box>
  );
}
