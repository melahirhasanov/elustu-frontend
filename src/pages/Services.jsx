import { Link as RouterLink, useParams } from "react-router-dom";
import { Box, Breadcrumbs, Button, Container, Link, Typography } from "@mui/material";
import ChevronRightIcon from "@mui/icons-material/ChevronRight";
import ServiceLinks from "../components/ServiceLinks";
import usePageMeta from "../hooks/usePageMeta";
import { SERVICES, lowerName, serviceBySlug } from "../constants/seo";
import NotFound from "./NotFound";

const findFor = (name, problem) => `/tap?${new URLSearchParams({ xidmet: name, ...(problem && { problem }) })}`;
const toItem = (s) => ({ name: s.name, to: `/xidmetler/${s.slug}` });
const title = { fontSize: { xs: "2rem", md: "3rem" }, lineHeight: 1.1 };
const subtitle = { fontSize: { xs: "1.4rem", md: "1.6rem" }, mb: 2 };

function ServiceList() {
  usePageMeta({
    title: "Bütün usta xidmətləri Bakıda | Əlüstü",
    description: `Əlüstü-də ${SERVICES.length} xidmət növü: santexnik, elektrikçi, kombi, kondisioner, mebel, təmir-tikinti ustası və s. Yaxınlıqdakı ustanı tapın.`,
    path: "/xidmetler",
  });
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
      <Typography variant="h1" sx={{ ...title, mb: 1.5 }}>Usta xidmətləri</Typography>
      <Typography color="text.secondary" sx={{ mb: { xs: 3, md: 5 }, maxWidth: 600, fontSize: 18 }}>
        Hansı usta lazım olduğunu bilmirsiniz? <Link component={RouterLink} to="/tap">Problemi yazın</Link>, uyğun ixtisası sayt tapsın.
      </Typography>
      <ServiceLinks items={SERVICES.map(toItem)} columns={{ xs: "1fr", sm: "1fr 1fr", md: "repeat(3, 1fr)" }} />
    </Container>
  );
}

function ServiceDetail({ service }) {
  usePageMeta({ title: service.title, description: service.description, path: `/xidmetler/${service.slug}` });
  const short = service.name.replace(/\s*\(.*?\)/, "");
  const related = SERVICES.filter((s) => s.popular && s.slug !== service.slug).slice(0, 8);
  return (
    <Container maxWidth="lg" sx={{ py: { xs: 4, md: 7 } }}>
      <Breadcrumbs sx={{ mb: 3 }}>
        <Link component={RouterLink} to="/" underline="hover" color="inherit">Əlüstü</Link>
        <Link component={RouterLink} to="/xidmetler" underline="hover" color="inherit">Xidmətlər</Link>
        <Typography color="text.primary">{short}</Typography>
      </Breadcrumbs>
      <Box sx={{ display: "grid", gridTemplateColumns: { xs: "minmax(0, 1fr)", md: "minmax(0, 1fr) minmax(0, 1fr)" }, columnGap: 10, rowGap: 5, alignItems: "start" }}>
        <Box>
          <Typography variant="h1" sx={title}>{short} Bakıda</Typography>
          <Typography sx={{ mt: 2, mb: 3, fontSize: 18, maxWidth: 520 }} color="text.secondary">{service.description}</Typography>
          <Button size="large" variant="contained" component={RouterLink} to={findFor(service.name)}>
            Yaxınlıqdakı {lowerName(short)} tap
          </Button>
        </Box>

        {service.problems.length > 0 && (
          <Box>
            <Typography variant="h2" sx={subtitle}>Nə baş verib?</Typography>
            <Box component="ul" sx={{ listStyle: "none", m: 0, p: 0, borderBottom: 1, borderColor: "divider" }}>
              {service.problems.map((p) => (
                <Box component="li" key={p} sx={{ borderTop: 1, borderColor: "divider" }}>
                  <Box component={RouterLink} to={findFor(service.name, p)}
                    sx={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: 2, py: 1.5, fontSize: 17, fontWeight: 500, color: "text.primary", textDecoration: "none", "& svg": { color: "text.secondary" }, "&:hover span": { textDecoration: "underline", textUnderlineOffset: "4px" } }}>
                    <span>{p}</span>
                    <ChevronRightIcon />
                  </Box>
                </Box>
              ))}
            </Box>
          </Box>
        )}
      </Box>

      <Box sx={{ mt: { xs: 6, md: 9 } }}>
        <Typography variant="h2" sx={subtitle}>Digər xidmətlər</Typography>
        <ServiceLinks items={related.map(toItem)} columns={{ xs: "1fr", sm: "1fr 1fr", md: "repeat(4, 1fr)" }} />
        <Link component={RouterLink} to="/xidmetler" sx={{ display: "inline-block", mt: 2, fontWeight: 600, textUnderlineOffset: "4px" }}>Bütün {SERVICES.length} xidmət</Link>
      </Box>
    </Container>
  );
}

export default function Services() {
  const { slug } = useParams();
  if (!slug) return <ServiceList />;
  const service = serviceBySlug(slug);
  return service ? <ServiceDetail service={service} /> : <NotFound />;
}
