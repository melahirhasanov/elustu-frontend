import { Box, IconButton, InputAdornment, List, ListItemButton, ListItemIcon, ListItemText, TextField, Typography } from "@mui/material";
import SearchIcon from "@mui/icons-material/Search";
import CloseIcon from "@mui/icons-material/Close";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import CategoryIcon from "../CategoryIcon";
import { isTyping } from "../../utils/problemMatch";


/**
 * Problem axtarışı: mətn sahəsi və uyğun ixtisasların siyahısı. Ana səhifə və /tap sihirbazı birlikdə istifadə edir.
 * overlay: nəticələr səhifəni aşağı itələmir, sahənin altında üzən panel kimi açılır
 */
export default function ProblemSearch({ text, onText, matches, counts, onPick, autoFocus = false, overlay = false }) {
  const typing = isTyping(text);

  const countLabel = (c) => {
    if (!counts) return null;
    return counts[c] ? `${counts[c]} aktiv usta` : "Hazırda aktiv usta yoxdur";
  };

  return (
    <Box sx={{ position: "relative", flex: 1, minWidth: 0 }}>
      <TextField
        autoFocus={autoFocus}
        fullWidth
        value={text}
        onChange={(e) => onText(e.target.value)}
        onKeyDown={(e) => {
          if (e.key === "Enter" && matches[0]) onPick(matches[0].category);
          if (e.key === "Escape") onText("");
        }}
        placeholder="Kombi işləmir, kran axır, işıq yanmır…"
        inputProps={{ "aria-label": "Problemi yazın", maxLength: 200 }}
        InputProps={{
          startAdornment: <InputAdornment position="start"><SearchIcon color="primary" /></InputAdornment>,
          endAdornment: text && (
            <InputAdornment position="end">
              <IconButton size="small" onClick={() => onText("")} aria-label="Təmizlə"><CloseIcon fontSize="small" /></IconButton>
            </InputAdornment>
          ),
          sx: { fontSize: 17, py: 0.5, bgcolor: "background.paper" },
        }}
      />

      {typing && (
        <Box
          sx={overlay
            ? { position: "absolute", top: "100%", left: 0, right: 0, mt: 1, zIndex: 5, px: 1.5, py: 1, borderRadius: 3, border: 1, borderColor: "divider", bgcolor: "background.paper", color: "text.primary", boxShadow: "0 16px 40px rgba(16,28,24,.22)", maxHeight: 340, overflowY: "auto" }
            : { mt: 1.5 }}
        >
          {matches.length > 0 ? (
            <>
              <Typography variant="overline" color="text.secondary">Uyğun ustalar</Typography>
              <List disablePadding sx={overlay ? undefined : { border: 1, borderColor: "divider", borderRadius: 3, overflow: "hidden" }}>
                {matches.map(({ category, reason }, i) => (
                  <ListItemButton key={category} onClick={() => onPick(category)} divider={i < matches.length - 1} sx={{ py: 1.25, px: overlay ? 0.5 : 2 }}>
                    <ListItemIcon sx={{ minWidth: 44 }}>
                      <Box sx={{ width: 34, height: 34, borderRadius: 2, bgcolor: "surface.tint", color: "primary.main", display: "grid", placeItems: "center", "& svg": { fontSize: 20 } }}>
                        <CategoryIcon category={category} />
                      </Box>
                    </ListItemIcon>
                    <ListItemText
                      primary={category}
                      secondary={[i === 0 && reason === "problem" ? "Ən uyğun" : null, countLabel(category)].filter(Boolean).join(" · ")}
                      primaryTypographyProps={{ fontWeight: 600 }}
                    />
                    <ChevronRightIcon color="action" />
                  </ListItemButton>
                ))}
              </List>
            </>
          ) : (
            <Typography variant="body2" color="text.secondary" sx={{ py: 1 }}>
              Uyğun ixtisas tapılmadı. Başqa sözlə yazın və ya aşağıdan seçin.
            </Typography>
          )}
        </Box>
      )}
    </Box>
  );
}
