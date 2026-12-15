import { Link as RouterLink } from "react-router-dom";
import { Box, Typography } from "@mui/material";
import CategoryIcon from "./CategoryIcon";

// Xidmətlərin sadə siyahısı (ana səhifə və /xidmetler). items: [{ name, to, about? }]
export default function ServiceLinks({ items, columns }) {
  return (
    <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, display: "grid", gridTemplateColumns: columns, columnGap: 4 }}>
      {items.map(({ name, to, about }) => (
        <Box component="li" key={name} sx={{ borderTop: 1, borderColor: "divider" }}>
          <Box component={RouterLink} to={to}
            sx={{ display: "flex", alignItems: "center", gap: 2, py: about ? 2 : 1.5, color: "text.primary", textDecoration: "none", "& svg": { fontSize: 26, color: "primary.main", flexShrink: 0 }, "&:hover .ad": { textDecoration: "underline", textUnderlineOffset: "4px" } }}>
            <CategoryIcon category={name} />
            <Box sx={{ minWidth: 0 }}>
              <Typography className="ad" sx={{ fontWeight: 600, fontSize: about ? 18 : 16, lineHeight: 1.3 }}>{name}</Typography>
              {about && <Typography variant="body2" color="text.secondary">{about}</Typography>}
            </Box>
          </Box>
        </Box>
      ))}
    </Box>
  );
}
