import type { ComponentType } from 'react';
import { Dashboard } from './Dashboard';
import { Docs } from './Docs';
import { Playground } from './Playground';

export type Sample = {
  path: string;
  label: string;
  title: string;
  blurb: string;
  Component: ComponentType;
};

export const samples: Sample[] = [
  {
    path: '/playground',
    label: 'Playground',
    title: 'Component playground',
    blurb: 'A hero, a live control that edits something visible, and the snippet it produces. The shape of most component demos.',
    Component: Playground,
  },
  {
    path: '/dashboard',
    label: 'Dashboard',
    title: 'Dashboard',
    blurb: 'Stat tiles above a dense table, with status chips. The shape of a tool or service dashboard.',
    Component: Dashboard,
  },
  {
    path: '/docs',
    label: 'Docs',
    title: 'Documentation',
    blurb: 'Long-form prose with headings, code and lists. The shape of a README promoted to a page.',
    Component: Docs,
  },
];
