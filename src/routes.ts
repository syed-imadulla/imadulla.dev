import { createElement, type ComponentType } from 'react';
import { cheatsheetsStudy, ctsStudy, flovaStudy, gitsyncStudy, hackKitStudy, humanTouchStudy, minisStudy, pebloTvStudy, prarohaStudy, saveitStudy, studyflowStudy, tenderStudy, type CaseStudy } from './data/caseStudies';
import { CaseStudyPage } from './pages/CaseStudyPage';
import { Home } from './pages/Home';
import { NotFound } from './pages/NotFound';
import { Play } from './pages/Play';
import { Projects } from './pages/Projects';

export interface Route { path: string; title: string; description: string; image: string; Page: ComponentType }

const caseStudy = (study: CaseStudy) => () => createElement(CaseStudyPage, { study });

/** Page details for the projects that don't have a card on the home page. */
const projectRoute = (study: CaseStudy, image: string): Route => ({
  path: study.project.page,
  Page: caseStudy(study),
  image: `/share/${image}.png`,
  title: `${study.project.name}: how it was built | Syed Imadulla`,
  description: `${study.intro} How it works, and the decisions behind it.`,
});

export const routes: Route[] = [
  { path: '/', Page: Home, image: '/share/home.png', title: 'Syed Imadulla | Full-stack developer', description: 'Computer Science student and full-stack developer from Karnataka, India. Three live AI products, with the design decisions behind them.' },
  { path: '/projects/', Page: Projects, image: '/share/home.png', title: 'All projects | Syed Imadulla', description: 'Apps, AI plugins and experiments by Syed Imadulla, each labelled live, in progress or code only.' },
  { path: '/projects/flova/', Page: caseStudy(flovaStudy), image: '/share/flova.png', title: 'FLOVA: how it was built | Syed Imadulla', description: 'Tells people with irregular income what is safe to spend today. The architecture, three design decisions and a real bug.' },
  { path: '/projects/chaos-to-solution/', Page: caseStudy(ctsStudy), image: '/share/cts.png', title: 'Chaos to Solution: how it was built | Syed Imadulla', description: 'A different challenge for each of about 63 hackathon teams. The architecture, three design decisions and a real bug.' },
  { path: '/projects/tender-saathi/', Page: caseStudy(tenderStudy), image: '/share/tender-saathi.png', title: 'Tender Saathi: how it was built | Syed Imadulla', description: 'Finds the Indian Standard a tender needs. The architecture, three design decisions and a real bug.' },
  projectRoute(prarohaStudy, 'praroha'),
  projectRoute(humanTouchStudy, 'human-touch'),
  projectRoute(hackKitStudy, 'hack-kit'),
  projectRoute(gitsyncStudy, 'gitsync'),
  projectRoute(saveitStudy, 'saveit'),
  projectRoute(studyflowStudy, 'studyflow-ai'),
  projectRoute(pebloTvStudy, 'peblo-tv'),
  projectRoute(minisStudy, 'minis'),
  projectRoute(cheatsheetsStudy, 'cheatsheetshub'),
  { path: '/play/', Page: Play, image: '/share/home.png', title: 'Stick-man | Syed Imadulla', description: 'A small stick-man game.' },
];

export const notFound: Route = { path: '/404', Page: NotFound, image: '/share/home.png', title: 'Page not found | Syed Imadulla', description: 'This page does not exist.' };

export function matchRoute(pathname: string): Route {
  const path = pathname.endsWith('/') ? pathname : `${pathname}/`;
  return routes.find((route) => route.path === path) ?? notFound;
}
