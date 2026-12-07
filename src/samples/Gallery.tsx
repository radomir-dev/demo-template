import OpenInNewIcon from '@mui/icons-material/OpenInNew';
import { Button, Card, CardActions, CardContent, Divider, Stack, Typography } from '@mui/material';
import { Link } from 'react-router-dom';
import { samples } from './registry';
import { SamplePage } from './SamplePage';

const WILD_DEMO = 'https://radomir.dev/mui-collage-fab/';
const WILD_REPO = 'https://github.com/radomir-dev/mui-collage-fab';

export function Gallery() {
  return (
    <SamplePage
      title="Sample gallery"
      lead="Three pages built from the same scaffold, to show what a finished demo looks like. The chrome around them — app bar, Octocat link, author and version watermarks — ships with the template and needs no wiring."
    >
      <Stack spacing={2}>
        {samples.map(({ path, title, blurb }) => (
          <Card key={path} variant="outlined">
            <CardContent>
              <Typography variant="h6" fontWeight={700} gutterBottom>
                {title}
              </Typography>
              <Typography color="text.secondary">{blurb}</Typography>
            </CardContent>
            <CardActions sx={{ px: 2, pb: 2 }}>
              <Button component={Link} to={path} size="small">
                Open sample
              </Button>
            </CardActions>
          </Card>
        ))}
      </Stack>

      <Divider sx={{ my: 5 }} />

      <Stack spacing={1.5}>
        <Typography variant="h5" fontWeight={900}>
          In the wild
        </Typography>
        <Typography color="text.secondary">
          mui-collage-fab is a real project built from this template: same chrome, version badge
          wired to its latest release.
        </Typography>
        <Stack direction="row" spacing={1}>
          <Button href={WILD_DEMO} target="_blank" rel="noopener noreferrer" endIcon={<OpenInNewIcon />}>
            Open the demo
          </Button>
          <Button href={WILD_REPO} target="_blank" rel="noopener noreferrer" color="inherit">
            Repository
          </Button>
        </Stack>
      </Stack>
    </SamplePage>
  );
}
