import { AppBar, Box, Container, CssBaseline, ThemeProvider, Toolbar, Typography } from '@mui/material';
import { NavLink, Route, Routes } from 'react-router-dom';
import { theme } from './theme';
import { AuthorBadge, RepoLink, VersionBadge } from './site/ProjectChrome';
import { Gallery } from './samples/Gallery';
import { samples } from './samples/registry';

const NAV_SX = {
  color: 'text.secondary',
  fontSize: 13,
  fontWeight: 600,
  letterSpacing: '0.02em',
  textDecoration: 'none',
  whiteSpace: 'nowrap',
  '&:hover': { color: 'text.primary' },
  '&.active': { color: 'text.primary' },
} as const;

export default function App() {
  return (
    <ThemeProvider theme={theme}>
      <CssBaseline />
      <AppBar
        position="sticky"
        elevation={0}
        sx={{
          bgcolor: 'rgba(26, 26, 26, 0.9)',
          backdropFilter: 'blur(8px)',
          borderBottom: '1px solid',
          borderColor: 'divider',
        }}
      >
        <Toolbar sx={{ gap: 2 }}>
          <Typography
            variant="h6"
            fontWeight="900"
            color="white"
            component={NavLink}
            to="/"
            sx={{ whiteSpace: 'nowrap', textDecoration: 'none' }}
          >
            demo-template
          </Typography>
          <Box sx={{ flexGrow: 1 }} />
          <RepoLink />
        </Toolbar>
        <Toolbar
          variant="dense"
          sx={{
            gap: 3,
            minHeight: 44,
            borderTop: '1px solid',
            borderColor: 'divider',
            overflowX: 'auto',
          }}
        >
          <Typography component={NavLink} to="/" end sx={NAV_SX}>
            Gallery
          </Typography>
          {samples.map(({ path, label }) => (
            <Typography key={path} component={NavLink} to={path} sx={NAV_SX}>
              {label}
            </Typography>
          ))}
        </Toolbar>
      </AppBar>

      <Box component="main" sx={{ py: 6, pb: 10 }}>
        <Routes>
          <Route path="/" element={<Gallery />} />
          {samples.map(({ path, Component }) => (
            <Route key={path} path={path} element={<Component />} />
          ))}
          <Route
            path="*"
            element={
              <Container maxWidth="md">
                <Typography variant="h4" fontWeight={900} gutterBottom>
                  Page not found
                </Typography>
                <Typography color="text.secondary">Pick a page from the navigation bar.</Typography>
              </Container>
            }
          />
        </Routes>
      </Box>

      <AuthorBadge />
      <VersionBadge />
    </ThemeProvider>
  );
}
