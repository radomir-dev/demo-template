import { Container, Stack, Typography } from '@mui/material';
import type { ReactNode } from 'react';

type SamplePageProps = {
  title: string;
  lead: string;
  children: ReactNode;
};

export function SamplePage({ title, lead, children }: SamplePageProps) {
  return (
    <Container maxWidth="md">
      <Stack spacing={1.5} sx={{ mb: 5 }}>
        <Typography variant="h3" fontWeight={900}>
          {title}
        </Typography>
        <Typography color="text.secondary">{lead}</Typography>
      </Stack>
      {children}
    </Container>
  );
}
