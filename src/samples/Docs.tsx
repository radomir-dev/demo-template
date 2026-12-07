import { Box, Divider, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';
import { SamplePage } from './SamplePage';

const CODE_SX = {
  fontFamily: 'monospace',
  fontSize: 13,
  lineHeight: 1.6,
  p: 2,
  mb: 3,
  borderRadius: 1,
  bgcolor: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid',
  borderColor: 'divider',
  overflowX: 'auto',
} as const;

function Section({ id, title, children }: { id: string; title: string; children: ReactNode }) {
  return (
    <Box component="section" sx={{ mb: 4 }}>
      <Typography id={id} variant="h5" fontWeight={900} gutterBottom>
        {title}
      </Typography>
      <Stack spacing={2}>{children}</Stack>
    </Box>
  );
}

export function Docs() {
  return (
    <SamplePage
      title="Documentation"
      lead="Prose, headings, code and lists. This is the default shape for a project README turned into a page — and it happens to document the template itself."
    >
      <Section id="derivation" title="What the build derives">
        <Typography color="text.secondary">
          Nothing in the source hardcodes the deployment location. At build time the config works out
          the repository slug from <code>GITHUB_REPOSITORY</code> in Actions, falling back to the
          origin remote, and builds these values from it:
        </Typography>
        <Box
          component="ul"
          sx={{ m: 0, pl: 3, color: 'text.secondary', '& li': { mb: 0.5 } }}
        >
          <li>
            base path — <code>/&lt;repo&gt;/</code> in production, <code>/</code> in dev
          </li>
          <li>
            canonical URL and Open Graph tags — <code>https://radomir.dev/&lt;repo&gt;/</code>
          </li>
          <li>the Octocat link, and the release the version watermark points at</li>
        </Box>
      </Section>

      <Divider sx={{ mb: 4 }} />

      <Section id="deploy" title="Getting it live">
        <Typography color="text.secondary">
          Every push to main builds and force-pushes the output to the gh-pages branch:
        </Typography>
        <Box component="pre" sx={CODE_SX}>
          {['npm ci', 'npm run build', '# dist/ → gh-pages (force orphan)'].join('\n')}
        </Box>
        <Typography color="text.secondary">
          Pages has to be pointed at that branch once, per repository, in the repository settings.
          Until then the branch exists but nothing is served.
        </Typography>
      </Section>

      <Divider sx={{ mb: 4 }} />

      <Section id="version" title="Keeping the version watermark honest">
        <Typography color="text.secondary">
          The watermark reads <code>package.json</code> and links to{' '}
          <code>releases/tag/v&lt;version&gt;</code>. When a release workflow bumps that version
          after the deploy has already run, the page is one version behind. Add this trigger to the
          deploy workflow so it rebuilds after a release:
        </Typography>
        <Box component="pre" sx={CODE_SX}>
          {['on:', '  workflow_run:', '    workflows: ["Publish to npm"]', '    types: [completed]'].join('\n')}
        </Box>
        <Typography color="text.secondary">
          Guard the job so a failed release does not redeploy the previous version.
        </Typography>
      </Section>
    </SamplePage>
  );
}
