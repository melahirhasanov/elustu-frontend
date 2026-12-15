import { useState } from "react";
import { Box, Button, ButtonBase, Dialog, IconButton, Stack, Typography, useMediaQuery, useTheme } from "@mui/material";
import CloseIcon from "@mui/icons-material/Close";
import ChevronLeftIcon from "@mui/icons-material/ChevronLeft";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import FavoriteIcon from "@mui/icons-material/Favorite";
import FavoriteBorderIcon from "@mui/icons-material/FavoriteBorder";
import WorkThumb from "../WorkThumb";
import { isVideoMedia, mediaUrl } from "../../utils/media";
import { formatDate } from "../../utils/date";

const FIRST = 7; // bir böyük və altı kiçik: cərgələr tam dolur

function Viewer({ post }) {
  const [broken, setBroken] = useState(false);
  const fit = { display: "block", maxWidth: "100%", maxHeight: "100%", margin: "auto", objectFit: "contain" };
  if (broken) return <Typography sx={{ m: "auto", p: 4 }}>{isVideoMedia(post) ? "Video" : "Şəkil"} artıq əlçatan deyil</Typography>;
  return isVideoMedia(post)
    ? <video src={mediaUrl(post.media)} controls playsInline onError={() => setBroken(true)} style={fit} />
    : <img src={mediaUrl(post.media)} alt={post.title} onError={() => setBroken(true)} style={fit} />;
}

// Görülmüş işlər: ilk iş böyük, klikləyəndə tam ölçüdə açılır (ox düymələri ilə keçid)
export default function WorksGallery({ posts, likes, onLike, onDelete }) {
  const fullScreen = useMediaQuery(useTheme().breakpoints.down("sm"));
  const [openId, setOpenId] = useState(null);
  const [showAll, setShowAll] = useState(false);
  const index = posts.findIndex((p) => p._id === openId);
  const post = posts[index];
  const shown = showAll ? posts : posts.slice(0, FIRST);
  const featured = posts.length === 1 || posts.length >= 3; // 2 iş yan-yana bərabər dayanır

  const go = (step) => setOpenId(posts[(index + step + posts.length) % posts.length]._id);
  const onKeyDown = (e) => {
    if (e.target.tagName === "VIDEO" || posts.length < 2) return; // videoda oxlar vaxtı dəyişir
    if (e.key === "ArrowRight") go(1);
    if (e.key === "ArrowLeft") go(-1);
  };

  return (
    <>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "1fr 1fr", sm: featured ? "repeat(3, 1fr)" : "1fr 1fr" }, gap: { xs: 1, sm: 1.5 } }}>
        {shown.map((p, i) => {
          const big = featured && i === 0;
          return (
            <ButtonBase
              key={p._id}
              onClick={() => setOpenId(p._id)}
              aria-label={`${p.title}: böyüt`}
              sx={{ display: "block", textAlign: "left", borderRadius: 2, ...(big && { gridColumn: "1 / -1" }), "&:hover img": { opacity: 0.9 }, "&.Mui-focusVisible": { outline: 3, outlineColor: "primary.main", outlineOffset: 2 } }}
            >
              <WorkThumb work={p} width={big ? 760 : 300} height={big ? 428 : 225} sx={big ? { aspectRatio: "16 / 9" } : undefined} />
              <Typography variant="body2" noWrap={!big} sx={{ mt: 0.75, fontWeight: 600 }}>{p.title}</Typography>
            </ButtonBase>
          );
        })}
      </Box>
      {posts.length > FIRST && !showAll && (
        <Button variant="outlined" onClick={() => setShowAll(true)} sx={{ mt: 2 }}>Bütün işlər ({posts.length})</Button>
      )}

      <Dialog open={Boolean(post)} onClose={() => setOpenId(null)} onKeyDown={onKeyDown} fullScreen={fullScreen} fullWidth maxWidth="md" aria-labelledby="is-basligi">
        {post && (
          <>
            <Stack direction="row" alignItems="center" spacing={0.5} sx={{ pl: 2.5, pr: 1, py: 1 }}>
              <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>{index + 1} / {posts.length}</Typography>
              {posts.length > 1 && <IconButton onClick={() => go(-1)} aria-label="Əvvəlki iş"><ChevronLeftIcon /></IconButton>}
              {posts.length > 1 && <IconButton onClick={() => go(1)} aria-label="Növbəti iş"><ChevronRightIcon /></IconButton>}
              <IconButton onClick={() => setOpenId(null)} aria-label="Bağla"><CloseIcon /></IconButton>
            </Stack>
            <Box sx={{ height: { xs: "56vh", sm: "60vh" }, flexShrink: 0, display: "flex", bgcolor: "#101716", color: "#fff" }}>
              <Viewer key={post._id} post={post} />
            </Box>
            <Box sx={{ p: 2.5, overflowY: "auto" }}>
              <Typography id="is-basligi" variant="h6" component="h2">{post.title}</Typography>
              <Typography color="text.secondary" sx={{ mt: 0.5, whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{post.description}</Typography>
              <Stack direction="row" alignItems="center" spacing={1} sx={{ mt: 1.5 }}>
                <Button
                  size="small" color="inherit" onClick={() => onLike(post._id)} aria-pressed={Boolean(likes[post._id]?.liked)}
                  startIcon={likes[post._id]?.liked ? <FavoriteIcon color="error" /> : <FavoriteBorderIcon />}
                >
                  Bəyən{likes[post._id]?.count ? ` · ${likes[post._id].count}` : ""}
                </Button>
                <Typography variant="body2" color="text.secondary" sx={{ flex: 1 }}>{formatDate(post.createdAt)}</Typography>
                {onDelete && <Button size="small" color="error" onClick={() => onDelete(post._id)}>İşi sil</Button>}
              </Stack>
            </Box>
          </>
        )}
      </Dialog>
    </>
  );
}
