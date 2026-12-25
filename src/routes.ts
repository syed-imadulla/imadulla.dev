import type { ComponentType } from 'react';
import { Cts } from './pages/Cts';
import { Flova } from './pages/Flova';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Projects } from './pages/Projects';
import { TenderSaathi } from './pages/TenderSaathi';

export interface Route { path: string; title: string; description: string; image: string; Page: ComponentType }

export const routes: Route[] = [
  { path: '/', Page: Home, image: '/share/home.png', title: 'Syed Imadulla | Full-stack developer', description: 'Computer Science student and full-stack developer from Karnataka, India. See the problems I worked on, what broke and how I fixed it.' },
  { path: '/projects/', Page: Projects, image: '/share/home.png', title: 'All projects | Syed Imadulla', description: 'Apps, AI plugins and experiments by Syed Imadulla, each labelled live, in progress or code only.' },
  { path: '/projects/flova/', Page: Flova, image: '/share/flova.png', title: 'FLOVA: how it was built | Syed Imadulla', description: 'A voice-first money app for people whose income changes every day. How it works, what went wrong and who built it.' },
  { path: '/projects/chaos-to-solution/', Page: Cts, image: '/share/cts.png', title: 'Chaos to Solution: how it was built | Syed Imadulla', description: 'About 63 hackathon teams needed different challenges of the same level. How the app made one for each.' },
  { path: '/projects/tender-saathi/', Page: TenderSaathi, image: '/share/tender-saathi.png', title: 'Tender Saathi: how it was built | Syed Imadulla', description: 'Finds the Indian Standard that fits a government tender and shows how strong the evidence is.' },
];

export const notFound: Route = { path: '/404', Page: NotFound, image: '/share/home.png', title: 'Page not found | Syed Imadulla', description: 'This page does not exist.' };

export function matchRoute(pathname: string): Route {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return routes.find((route) => route.path === path) ?? notFound;
}
