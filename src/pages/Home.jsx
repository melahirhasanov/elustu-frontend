import { useEffect, useMemo, useState } from "react";
import { Link as RouterLink, Navigate, useLocation, useNavigate, useSearchParams } from "react-router-dom";
import { Box, Button, Container, Grid, Link, Stack, Typography } from "@mui/material";
import api from "../api/client";
import { CATEGORIES } from "../constants/data";
import ServiceLinks from "../components/ServiceLinks";
import MasterCard from "../components/MasterCard";
import TapeMeasure from "../components/TapeMeasure";
import ProblemSearch from "../components/find/ProblemSearch";
import { isTyping, matchCategories } from "../utils/problemMatch";
import { countAvailable, featuredMasters } from "../utils/masters";

const FIND = "/tap";
const findFor = (category, problem) => `${FIND}?${new URLSearchParams({ xidmet: category, ...(problem && { problem }) })}`;

const EXAMPLES = [
  ["Kran axır", "Santexnik"],
  ["İşıq yanmır", "Elektrikçi"],
  ["Kombi xəta verir", "Kombi ustası"],
  ["Kondisioner soyutmur", "Kondisioner ustası"],
];

const SERVICES = [
  ["Santexnik", "Kran, boru, unitaz, su təzyiqi"],
  ["Elektrikçi", "İşıq, rozetka, avtomat, naqil"],
  ["Kondisioner ustası", "Quraşdırma, təmizlik, qaz doldurma"],
  ["Kombi ustası", "Xəta kodu, isti su, radiator"],
  ["Mebel ustası", "Yığma, sökmə, təmir"],
  ["Malyar (Rəngsaz)", "Divar və tavanın rənglənməsi"],
  ["Təmizlik ustası", "Mənzil, ofis, təmirdən sonra"],
  ["Təmir-tikinti ustası", "Otaq, hamam və ya bütöv mənzil"],
];

const STEPS = [
  ["Problemi yazın", "Öz sözlərinizlə, necə danışırsınızsa elə. Uyğun ixtisası sayt özü tapır."],
  ["Ünvanı göstərin", "20 km-ə qədər məsafədə sifariş qəbul edən ustalar xəritədə görünür."],
  ["Ustanı seçin", "Rəylərinə və yol məsafəsinə baxın, saytdan yazın və ya zəng edin."],
  ["Sifariş verin", "Usta yola çıxanda gəlişini xəritədə izləyə bilərsiniz."],
];

const FACTS = [
  ["Ödəniş", "Sayt müştəridən haqq almır. Qiyməti usta ilə razılaşır, pulu iş bitəndən sonra birbaşa ona verirsiniz."],
  ["Telefon nömrəniz", "Ustaya görünmür. Zəng də, yazışma da sayt üzərindən gedir."],
  ["Rəylər", "Yalnız işi tamamlanmış müştəri rəy yaza bilər."],
  ["İş pis görülsə", "Sifarişin içindən şikayət göndərin, komandamız araşdırsın."],
];

const sectionTitle = { fontSize: { xs: "1.75rem", md: "2.25rem" }, lineHeight: 1.15 };

export default function Home() {
  const [params] = useSearchParams();
  const navigate = useNavigate();
  const { hash } = useLocation();
  const [text, setText] = useState("");
  const [masters, setMasters] = useState(null);
  const matches = useMemo(() => matchCategories(text), [text]);
  const counts = useMemo(() => (masters ? countAvailable(masters) : null), [masters]);
  const featured = useMemo(() => featuredMasters(masters || []), [masters]);

  useEffect(() => {
    api.get("/api/master").then(({ data }) => setMasters(data)).catch(() => {});
  }, []);

  // Başqa səhifədən "/#nece-isleyir" linki ilə gələndə həmin bölməyə sürüşdür
  useEffect(() => {
    if (!hash) return;
    const t = setTimeout(() => document.getElementById(hash.slice(1))?.scrollIntoView({ behavior: "smooth" }), 100);
    return () => clearTimeout(t);
  }, [hash]);

  // Köhnə paylaşılmış linklər (/?xidmet=..&lat=..) usta axtarışına yönləndirilir
  if (params.get("xidmet") || params.get("lat")) return <Navigate to={`${FIND}?${params}`} replace />;

  const pick = (category) => navigate(findFor(category, text.trim()));
  const submit = () => {
    if (matches[0]) pick(matches[0].category);
    else if (!isTyping(text)) navigate(FIND);
  };

  return (
    <>
      {/* AXTARIŞ */}
      <Box sx={{ bgcolor: "surface.brand", color: "#fff" }}>
        <Container maxWidth="lg" sx={{ pt: { xs: 5, md: 11 }, pb: { xs: 6, md: 11 } }}>
          <Typography variant="h1" sx={{ fontSize: { xs: "2.5rem", sm: "3.5rem", md: "4.75rem" }, lineHeight: 1.02, letterSpacing: "-0.035em", maxWidth: 820, textWrap: "balance" }}>
            Nəyi düzəltmək lazımdır?
          </Typography>
          <Typography sx={{ mt: { xs: 2, md: 2.5 }, mb: { xs: 3, md: 4 }, fontSize: { xs: 17, md: 20 }, lineHeight: 1.5, maxWidth: 560, color: "rgba(255,255,255,.86)" }}>
            Problemi yazın, yaxınlıqdakı ustaları xəritədə göstərək.
          </Typography>

          <Stack direction={{ xs: "column", sm: "row" }} spacing={1.5} alignItems={{ sm: "stretch" }} sx={{ maxWidth: 760 }}>
            <ProblemSearch overlay text={text} onText={setText} matches={matches} counts={counts} onPick={pick} />
            <Button variant="contained" color="secondary" size="large" onClick={submit} sx={{ px: 4, minHeight: 56, fontSize: 17, flexShrink: 0 }}>
              Usta tap
            </Button>
          </Stack>

          <Stack direction="row" flexWrap="wrap" useFlexGap sx={{ mt: 2, columnGap: 2.5, rowGap: 0.5 }}>
            {EXAMPLES.map(([problem, category]) => (
              <Link key={problem} component={RouterLink} to={findFor(category, problem)}
                sx={{ py: 0.75, color: "rgba(255,255,255,.86)", textDecorationColor: "rgba(255,255,255,.4)", textUnderlineOffset: "4px", "&:hover": { color: "#fff", textDecorationColor: "currentColor" } }}>
                {problem}
              </Link>
            ))}
          </Stack>
        </Container>
        <TapeMeasure />
      </Box>

      {/* XİDMƏTLƏR */}
      <Box sx={{ bgcolor: "background.paper" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 6, md: 10 } }}>
          <Grid container spacing={{ xs: 3, md: 6 }}>
            <Grid item xs={12} md={4}>
              <Typography variant="h2" sx={sectionTitle}>Hansı usta lazımdır?</Typography>
              <Link component={RouterLink} to="/xidmetler" sx={{ display: "inline-block", mt: 2, py: 0.5, fontWeight: 600, textUnderlineOffset: "4px" }}>
                Bütün {CATEGORIES.length} xidmət
              </Link>
            </Grid>
            <Grid item xs={12} md={8}>
              <ServiceLinks items={SERVICES.map(([name, about]) => ({ name, about, to: findFor(name) }))} columns={{ xs: "1fr", sm: "1fr 1fr" }} />
            </Grid>
          </Grid>
        </Container>
      </Box>

      {/* USTALAR: yalnız işi tamamlanmış və ya rəyi olan real ustalar olanda görünür */}
      {featured.length === 3 && (
        <Container maxWidth="lg" sx={{ pt: { xs: 6, md: 10 } }}>
          <Stack direction="row" justifyContent="space-between" alignItems="baseline" spacing={2} sx={{ mb: 3 }}>
            <Typography variant="h2" sx={sectionTitle}>Sifariş qəbul edən ustalar</Typography>
            <Link component={RouterLink} to="/ustalar" sx={{ fontWeight: 600, textUnderlineOffset: "4px", whiteSpace: "nowrap" }}>Hamısı</Link>
          </Stack>
          <Stack spacing={1.5}>
            {featured.map((m) => <MasterCard key={m._id} master={m} />)}
          </Stack>
        </Container>
      )}

      {/* NECƏ İŞLƏYİR */}
      <Container id="nece-isleyir" maxWidth="lg" sx={{ py: { xs: 6, md: 10 }, scrollMarginTop: 68 }}>
        <Grid container spacing={{ xs: 5, md: 10 }}>
          <Grid item xs={12} md={6}>
            <Typography variant="h2" sx={{ ...sectionTitle, mb: 3 }}>Necə işləyir</Typography>
            <Box component="ol" sx={{ m: 0, pl: 3, "& li::marker": { fontWeight: 700, color: "primary.main" } }}>
              {STEPS.map(([title, about]) => (
                <Box component="li" key={title} sx={{ pl: 1, mb: 2.5, fontSize: 18 }}>
                  <Typography component="span" sx={{ fontWeight: 600, fontSize: 18 }}>{title}</Typography>
                  <Typography color="text.secondary" sx={{ maxWidth: 460 }}>{about}</Typography>
                </Box>
              ))}
            </Box>
          </Grid>
          <Grid item xs={12} md={6}>
            <Typography variant="h2" sx={{ ...sectionTitle, mb: 3 }}>Əvvəlcədən bilin</Typography>
            <Box component="dl" sx={{ m: 0 }}>
              {FACTS.map(([title, about]) => (
                <Box key={title} sx={{ mb: 2.5 }}>
                  <Typography component="dt" sx={{ fontWeight: 600, fontSize: 18 }}>{title}</Typography>
                  <Typography component="dd" color="text.secondary" sx={{ m: 0, maxWidth: 500 }}>{about}</Typography>
                </Box>
              ))}
            </Box>
          </Grid>
        </Grid>
      </Container>

      {/* USTALAR ÜÇÜN */}
      <Box sx={{ bgcolor: "secondary.main", color: "secondary.contrastText" }}>
        <Container maxWidth="lg" sx={{ py: { xs: 5, md: 7 } }}>
          <Stack direction={{ xs: "column", md: "row" }} spacing={3} justifyContent="space-between" alignItems={{ md: "center" }}>
            <Box>
              <Typography variant="h2" sx={sectionTitle}>Özünüz ustasınız?</Typography>
              <Typography sx={{ mt: 1, fontSize: 18, maxWidth: 600 }}>
                Pulsuz profil açın və işlərinizi göstərin. Hansı sifarişi götürəcəyinizə və qiymətə özünüz qərar verirsiniz.
              </Typography>
            </Box>
            <Button component={RouterLink} to="/qeydiyyat?rol=usta" variant="contained" size="large"
              sx={{ px: 4, flexShrink: 0, bgcolor: "#16211E", color: "#fff", "&&:hover": { bgcolor: "#2C3835" } }}>
              Usta kimi qoşul
            </Button>
          </Stack>
        </Container>
      </Box>
    </>
  );
}
