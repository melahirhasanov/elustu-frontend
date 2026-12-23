import { useEffect, useRef, useState } from "react";
import { useSelector } from "react-redux";
import { Link as RouterLink, useLocation, useNavigate } from "react-router-dom";
import { Box, Button, Container, FormControlLabel, Skeleton, Snackbar, Stack, Switch, Typography } from "@mui/material";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import WorkHistoryOutlinedIcon from "@mui/icons-material/WorkHistoryOutlined";
import ChatBubbleOutlineIcon from "@mui/icons-material/ChatBubbleOutline";
import EditOutlinedIcon from "@mui/icons-material/EditOutlined";
import AddPhotoAlternateOutlinedIcon from "@mui/icons-material/AddPhotoAlternateOutlined";
import ReportOutlinedIcon from "@mui/icons-material/ReportOutlined";
import RatingBadge from "../RatingBadge";
import ReviewsSection from "../reviews/ReviewsSection";
import CallButton from "../../calls/CallButton";
import OrderDialog from "../orders/OrderDialog";
import useOnlineIds from "../../hooks/useOnlineIds";
import ComplaintDialog from "../complaints/ComplaintDialog";
import api, { errorMessage } from "../../api/client";
import DemoChip from "../DemoChip";
import PhotoEditor from "./PhotoEditor";
import UserAvatar from "../UserAvatar";
import MastersMap from "../map/MastersMap";
import { masterLatLng } from "../map/mapUtils";
import WorksGallery from "./WorksGallery";
import { formatMonthYear } from "../../utils/date";
import { masterFacts, masterStatus } from "../../utils/masters";

function InfoRow({ icon, children }) {
  return (
    <Stack direction="row" spacing={1.5} alignItems="center" sx={{ color: "text.secondary" }}>
      {icon}
      <Typography variant="body2" color="text.primary">{children}</Typography>
    </Stack>
  );
}

function Section({ area, title, children }) {
  return (
    <Box component="section" sx={{ gridArea: area, minWidth: 0 }}>
      <Typography variant="h5" component="h2" sx={{ mb: 2 }}>{title}</Typography>
      {children}
    </Box>
  );
}

// Usta profilinin ortaq görünüşü: ictimai səhifə (isOwner=false) və "Profilim" (isOwner=true)
export default function MasterProfileView({ master, isOwner, onEdit, onPhotoChange, onAddPost, postsVersion = 0 }) {
  const navigate = useNavigate();
  const location = useLocation();
  const { user, role } = useSelector((s) => s.auth);
  const onlineIds = useOnlineIds();
  const online = onlineIds.has(master._id);
  const [orderOpen, setOrderOpen] = useState(false);
  const [complaintOpen, setComplaintOpen] = useState(false);
  const [available, setAvailable] = useState(master.isAvailable !== false);
  const status = masterStatus({ ...master, isAvailable: available });

  // Usta "sifariş qəbul edirəm" rejimini dəyişir — söndürülübsə xəritədə görünmür
  const toggleAvailable = async (value) => {
    setAvailable(value);
    try {
      await api.put("/api/master/me/availability", { isAvailable: value });
    } catch {
      setAvailable(!value);
    }
  };
  const [posts, setPosts] = useState(null);
  const [likes, setLikes] = useState({});
  const [likeError, setLikeError] = useState("");
  const likePending = useRef(new Set());
  const fullName = `${master.name} ${master.surname}`;
  const position = masterLatLng(master);

  useEffect(() => {
    api
      .get("/api/post/post", { params: { userId: master._id } })
      .then(({ data }) => {
        const list = data.data || [];
        setPosts(list);
        const initial = {};
        for (const p of list) {
          const ids = (p.likes || []).map(String);
          initial[p._id] = { count: ids.length, liked: Boolean(user?.id) && ids.includes(String(user.id)) };
        }
        setLikes(initial);
      })
      .catch(() => setPosts([]));
  }, [master._id, user?.id, postsVersion]);

  const openOrder = () => {
    if (!user) return navigate("/giris", { state: { from: location.pathname } });
    setOrderOpen(true);
  };

  const toggleLike = async (postId) => {
    if (!user) return navigate("/giris", { state: { from: location.pathname } });
    if (likePending.current.has(postId)) return;
    likePending.current.add(postId);
    // Ürək dərhal dəyişir (server oyanana qədər 20 saniyə çəkə bilər), xəta olsa geri qayıdır
    const before = likes[postId] || { count: 0, liked: false };
    setLikes((prev) => ({ ...prev, [postId]: { count: Math.max(0, before.count + (before.liked ? -1 : 1)), liked: !before.liked } }));
    try {
      const { data } = await api.post(`/api/post/${postId}/like`);
      setLikes((prev) => ({ ...prev, [postId]: { count: data.likesCount, liked: data.liked } }));
    } catch (e) {
      setLikes((prev) => ({ ...prev, [postId]: before }));
      setLikeError(e.response ? errorMessage(e, "Bəyənmə yadda saxlanmadı") : "Serverlə bağlantı yoxdur, yenidən cəhd edin");
    } finally {
      likePending.current.delete(postId);
    }
  };

  const deletePost = async (postId) => {
    if (!window.confirm("Bu iş profilinizdən silinsin? Geri qaytarmaq olmayacaq.")) return;
    try {
      await api.delete(`/api/post/${postId}`);
      setPosts((prev) => prev.filter((p) => p._id !== postId));
    } catch {
      window.alert("İş silinmədi, yenidən cəhd edin.");
    }
  };

  return (
    <Container maxWidth="lg" sx={{ pt: { xs: 3, md: 6 }, pb: { xs: 5, md: 8 } }}>
      <Box
        sx={{
          display: "grid", columnGap: 8, rowGap: { xs: 4, md: 6 }, alignItems: "start",
          gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) 320px" },
          gridTemplateRows: { md: "auto auto 1fr" }, // yan sütun uzun olanda soldakı bölmələrin arası açılmasın
          gridTemplateAreas: {
            xs: '"kim" "elaqe" "isler" "haqqinda" "reyler"',
            md: '"kim elaqe" "isler haqqinda" "reyler haqqinda"',
          },
        }}
      >
        {/* Kim olduğu */}
        <Stack direction="row" spacing={{ xs: 2, md: 3 }} alignItems="flex-start" sx={{ gridArea: "kim" }}>
          {isOwner ? (
            <PhotoEditor name={fullName} src={master.profileImage} onChange={onPhotoChange} size={104} />
          ) : (
            <UserAvatar name={fullName} src={master.profileImage} sx={{ width: { xs: 80, md: 120 }, height: { xs: 80, md: 120 }, fontSize: { xs: 30, md: 44 } }} />
          )}
          <Box sx={{ minWidth: 0 }}>
            <Typography variant="h1" sx={{ fontSize: { xs: "1.75rem", md: "2.75rem" }, lineHeight: 1.1, overflowWrap: "anywhere" }}>{fullName}</Typography>
            <Typography sx={{ mt: 0.75, fontSize: { xs: 16, md: 18 } }} color="text.secondary">{master.category} · {master.city}</Typography>
            <Stack direction="row" alignItems="center" flexWrap="wrap" useFlexGap sx={{ mt: 1.25, columnGap: 2, rowGap: 0.5 }}>
              {master.isDemo ? <DemoChip /> : <RatingBadge master={master} size="medium" />}
              {masterFacts(master).map((f) => <Typography key={f} sx={{ fontWeight: 600 }}>{f}</Typography>)}
            </Stack>
          </Box>
        </Stack>

        {/* Əlaqə və ya öz profilini idarə etmək */}
        <Stack spacing={1} sx={{ gridArea: "elaqe" }}>
          {isOwner ? (
            <>
              <Button variant="contained" size="large" startIcon={<AddPhotoAlternateOutlinedIcon />} onClick={onAddPost}>Gördüyünüz işi əlavə edin</Button>
              <Button variant="outlined" startIcon={<EditOutlinedIcon />} onClick={onEdit}>Profili redaktə et</Button>
              <FormControlLabel
                control={<Switch checked={available} onChange={(e) => toggleAvailable(e.target.checked)} color="success" />}
                label={
                  <Box>
                    <Typography variant="body2" sx={{ fontWeight: 600 }}>{available ? "Sifariş qəbul edirəm" : "Sifariş qəbul etmirəm"}</Typography>
                    <Typography variant="caption" color="text.secondary">{available ? "Xəritədə görünürsünüz" : "Xəritədə gizlisiniz"}</Typography>
                  </Box>
                }
                sx={{ pt: 1 }}
              />
            </>
          ) : master.isDemo ? (
            <Typography variant="body2" color="text.secondary">Bu profil nümunədir, real usta deyil. Sifariş, mesaj və zəng qəbul etmir.</Typography>
          ) : (
            <>
              {role !== "master" && (
                <Button variant="contained" size="large" onClick={openOrder} disabled={Boolean(status)}>Sifariş ver</Button>
              )}
              <Stack direction="row" spacing={1} sx={{ "& > *": { flex: 1 }, "& > span, & button": { width: "100%" } }}>
                <Box><CallButton peerId={master._id} peerName={fullName} online={online} /></Box>
                <Button variant="outlined" startIcon={<ChatBubbleOutlineIcon />} component={RouterLink} to={`/mesajlar?usta=${master._id}`}>
                  Mesaj yaz
                </Button>
              </Stack>
              <Typography variant="body2" color="text.secondary">
                {[status, online ? "İndi saytdadır" : "İndi saytda deyil, mesajınızı girəndə görəcək"].filter(Boolean).join(". ")}
              </Typography>
            </>
          )}
        </Stack>

        <Section area="isler" title={posts?.length ? `Görülmüş işlər (${posts.length})` : "Görülmüş işlər"}>
          {posts === null ? (
            <Skeleton variant="rounded" sx={{ height: "auto", aspectRatio: "16 / 9" }} />
          ) : posts.length === 0 ? (
            <Typography color="text.secondary" sx={{ maxWidth: 520 }}>
              {isOwner
                ? "Hələ iş əlavə etməmisiniz. Müştəri ilk növbədə şəkillərə baxır: işdən əvvəl və sonra çəkilmiş bir-iki şəkil kifayətdir."
                : "Usta hələ iş şəkli əlavə etməyib. Mesaj yazıb nümunə istəyə bilərsiniz."}
            </Typography>
          ) : (
            <WorksGallery posts={posts} likes={likes} onLike={toggleLike} onDelete={isOwner ? deletePost : undefined} />
          )}
        </Section>

        <Section area="haqqinda" title="Haqqında">
          {master.bio ? (
            <Typography sx={{ whiteSpace: "pre-line", overflowWrap: "anywhere" }}>{master.bio}</Typography>
          ) : (
            <Typography color="text.secondary">
              {isOwner ? "Özünüz haqqında qısa məlumat yazın: hansı işləri görürsünüz, hansı rayonlara gedirsiniz." : "Usta özü haqqında məlumat yazmayıb."}
            </Typography>
          )}
          <Stack spacing={1.5} sx={{ mt: 2.5 }}>
            {isOwner && master.phone && (
              <InfoRow icon={<PhoneOutlinedIcon fontSize="small" />}>
                +{master.phone}
                <Typography component="span" variant="caption" color="text.secondary" sx={{ display: "block" }}>
                  Yalnız siz görürsünüz, müştərilər saytdan zəng edir
                </Typography>
              </InfoRow>
            )}
            <InfoRow icon={<WorkHistoryOutlinedIcon fontSize="small" />}>{formatMonthYear(master.createdAt)} ayından Əlüstüdə</InfoRow>
            <InfoRow icon={<PlaceOutlinedIcon fontSize="small" />}>{master.city}</InfoRow>
          </Stack>
          {position && (
            <Box sx={{ height: 220, mt: 2.5 }}>
              <MastersMap masters={[master]} />
            </Box>
          )}
          {!isOwner && user && !master.isDemo && (
            <Button size="small" color="inherit" startIcon={<ReportOutlinedIcon />} onClick={() => setComplaintOpen(true)} sx={{ mt: 2, ml: -1, color: "text.secondary" }}>
              Bu usta barədə şikayət et
            </Button>
          )}
        </Section>

        <Section area="reyler" title="Rəylər">
          <ReviewsSection masterId={master._id} />
        </Section>
      </Box>
      <Snackbar open={Boolean(likeError)} autoHideDuration={3500} onClose={() => setLikeError("")} message={likeError} anchorOrigin={{ vertical: "bottom", horizontal: "center" }} />
      {!isOwner && <OrderDialog open={orderOpen} master={master} onClose={() => setOrderOpen(false)} />}
      {!isOwner && user && <ComplaintDialog open={complaintOpen} onClose={() => setComplaintOpen(false)} masterId={master._id} targetName={fullName} />}
    </Container>
  );
}
