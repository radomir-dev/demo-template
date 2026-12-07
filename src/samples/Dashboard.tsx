import {
  Chip,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableRow,
  Typography,
} from '@mui/material';
import { SamplePage } from './SamplePage';

type Stat = { label: string; value: string; delta: string; good: boolean };

const STATS: Stat[] = [
  { label: 'Requests / 24h', value: '48,209', delta: '+6.1%', good: true },
  { label: 'p95 latency', value: '184 ms', delta: '−12 ms', good: true },
  { label: 'Error rate', value: '0.42%', delta: '+0.03 pp', good: false },
  { label: 'Queue depth', value: '37', delta: '−9', good: true },
];

type Deploy = { id: string; environment: string; status: 'ok' | 'running' | 'failed'; duration: string };

const DEPLOYS: Deploy[] = [
  { id: '#1042', environment: 'production', status: 'ok', duration: '48s' },
  { id: '#1041', environment: 'staging', status: 'running', duration: '12s' },
  { id: '#1040', environment: 'production', status: 'ok', duration: '51s' },
  { id: '#1039', environment: 'staging', status: 'failed', duration: '7s' },
  { id: '#1038', environment: 'preview', status: 'ok', duration: '39s' },
];

const STATUS_COLOR = { ok: 'success', running: 'info', failed: 'error' } as const;

export function Dashboard() {
  return (
    <SamplePage
      title="Dashboard"
      lead="Four tiles and a table, on sample data. The layout holds up from phone to desktop and never touches the template chrome."
    >
      <Stack spacing={3}>
        <Stack direction={{ xs: 'column', sm: 'row' }} spacing={2}>
          {STATS.map(({ label, value, delta, good }) => (
            <Paper key={label} variant="outlined" sx={{ p: 2, flex: 1 }}>
              <Typography variant="caption" color="text.secondary">
                {label}
              </Typography>
              <Typography variant="h5" fontWeight={900}>
                {value}
              </Typography>
              <Chip
                size="small"
                label={delta}
                color={good ? 'success' : 'warning'}
                variant="outlined"
                sx={{ mt: 0.5 }}
              />
            </Paper>
          ))}
        </Stack>

        <Paper variant="outlined" sx={{ overflowX: 'auto' }}>
          <Table size="small">
            <TableHead>
              <TableRow>
                <TableCell>Deploy</TableCell>
                <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Environment</TableCell>
                <TableCell>Status</TableCell>
                <TableCell align="right">Duration</TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {DEPLOYS.map(({ id, environment, status, duration }) => (
                <TableRow key={id}>
                  <TableCell sx={{ fontFamily: 'monospace' }}>{id}</TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{environment}</TableCell>
                  <TableCell>
                    <Chip size="small" label={status} color={STATUS_COLOR[status]} />
                  </TableCell>
                  <TableCell align="right">{duration}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </Paper>
      </Stack>
    </SamplePage>
  );
}
