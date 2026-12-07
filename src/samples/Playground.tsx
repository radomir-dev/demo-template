import { Box, Paper, Slider, Stack, Typography } from '@mui/material';
import { useState } from 'react';
import { SamplePage } from './SamplePage';

const CODE_SX = {
  fontFamily: 'monospace',
  fontSize: 13,
  lineHeight: 1.6,
  p: 2,
  borderRadius: 1,
  bgcolor: 'rgba(255, 255, 255, 0.04)',
  border: '1px solid',
  borderColor: 'divider',
  overflowX: 'auto',
} as const;

type ControlProps = {
  label: string;
  value: number;
  min: number;
  max: number;
  onChange: (value: number) => void;
};

function Control({ label, value, min, max, onChange }: ControlProps) {
  return (
    <Box>
      <Stack direction="row" justifyContent="space-between">
        <Typography variant="body2" color="text.secondary">
          {label}
        </Typography>
        <Typography variant="body2" fontFamily="monospace">
          {value}
        </Typography>
      </Stack>
      <Slider
        size="small"
        value={value}
        min={min}
        max={max}
        onChange={(_, next) => onChange(next as number)}
        aria-label={label}
      />
    </Box>
  );
}

export function Playground() {
  const [size, setSize] = useState(160);
  const [radius, setRadius] = useState(24);
  const [elevation, setElevation] = useState(8);

  const snippet = [
    '.card {',
    `  width: ${size}px;`,
    `  height: ${size}px;`,
    `  border-radius: ${radius}px;`,
    `  box-shadow: 0 ${elevation}px ${elevation * 2}px rgb(0 0 0 / 45%);`,
    '}',
  ].join('\n');

  return (
    <SamplePage
      title="Component playground"
      lead="Three sliders wired to something you can see, plus the styles they produce. Nothing below is specific to the template — swap it for your own component."
    >
      <Stack
        direction={{ xs: 'column', md: 'row' }}
        spacing={4}
        alignItems={{ xs: 'stretch', md: 'flex-start' }}
      >
        <Paper variant="outlined" sx={{ p: 3, flex: 1 }}>
          <Stack spacing={2.5}>
            <Control label="Size" value={size} min={80} max={240} onChange={setSize} />
            <Control label="Radius" value={radius} min={0} max={80} onChange={setRadius} />
            <Control label="Elevation" value={elevation} min={0} max={24} onChange={setElevation} />
          </Stack>
        </Paper>
        <Stack spacing={2} sx={{ flex: 1 }}>
          <Box
            sx={{
              display: 'grid',
              placeItems: 'center',
              minHeight: 220,
              borderRadius: 2,
              bgcolor: 'rgba(255, 255, 255, 0.03)',
            }}
          >
            <Box
              sx={{
                width: size,
                height: size,
                borderRadius: `${radius}px`,
                background: 'linear-gradient(135deg, #90caf9, #f48fb1)',
                boxShadow: `0 ${elevation}px ${elevation * 2}px rgb(0 0 0 / 45%)`,
                transition: 'all 120ms ease-out',
              }}
            />
          </Box>
          <Box component="pre" sx={CODE_SX}>
            {snippet}
          </Box>
        </Stack>
      </Stack>
    </SamplePage>
  );
}
