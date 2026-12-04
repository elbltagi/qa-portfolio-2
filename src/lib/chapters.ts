import { defectSeverity, moduleStories, staticSeverity, totals } from '../data/toolshop';
import { countAreas } from './traceability';
import { exitCriteria, qualityMetrics, riskRegister } from '../data/quality';

/**
 * The site map. One source of truth for the navbar, the chapter rail, the
 * footer, the home page's Explore grid and the detail-page routes.
 *
 * Every headline figure is computed from the delivered data, so a card can
 * never disagree with the page it introduces.
 */

export interface Chapter {
  id: string;
  index: string;
  label: string;
  short: string;
  tone?: 'light' | 'dark';
}

export const chapters: Chapter[] = [
  { id: 'project-name', index: '01', label: 'Result', short: 'Result' },
  { id: 'overview', index: '02', label: 'Mission', short: 'Mission' },
  { id: 'team', index: '03', label: 'The Team', short: 'Team' },
  { id: 'how-we-worked', index: '04', label: 'How We Worked', short: 'Method' },
  { id: 'explore', index: '05', label: 'The Work', short: 'Work', tone: 'dark' },
  { id: 'testing-types', index: '06', label: 'Disciplines', short: 'Disciplines' },
  { id: 'testing-activities', index: '07', label: 'Activities', short: 'Activities' },
  { id: 'test-levels', index: '08', label: 'Levels', short: 'Levels' },
  { id: 'timeline', index: '09', label: 'Timeline', short: 'Timeline' },
];

export interface DetailPage {
  path: string;
  index: string;
  title: string;
  short: string;
  eyebrow: string;
  blurb: string;
  figure: string;
  figureLabel: string;
  stats: Array<{ value: string; label: string }>;
}

const areaCount = countAreas(moduleStories);
// Counted, not typed: when the last unexecuted module was finally run, EX-2
// flipped to met and this card would otherwise still have claimed 6 of 7.
const notMetCriteria = exitCriteria.filter((c) => c.outcome !== 'met').length;

export const detailPages: DetailPage[] = [
  {
    path: '/stories',
    index: '01',
    title: 'User Stories',
    short: 'Stories',
    eyebrow: 'Modules Under Test',
    blurb:
      'One user story per module, each with the test cases written against it and the verdicts they returned.',
    figure: String(moduleStories.length),
    figureLabel: 'User stories delivered',
    stats: [
      { value: String(totals.cases), label: 'Cases written' },
      { value: `${totals.executed}`, label: 'Cases executed' },
    ],
  },
  {
    path: '/test-cases',
    index: '02',
    title: 'Test Cases',
    short: 'Cases',
    eyebrow: 'Written, Run and Reported',
    blurb:
      'Every test area mapped to its module, with what was executed and the verdict it returned.',
    figure: String(totals.cases),
    figureLabel: 'Test cases written',
    stats: [
      { value: `${totals.executed}`, label: 'Executed' },
      { value: String(totals.notRun), label: 'Never run' },
    ],
  },
  {
    path: '/bugs',
    index: '03',
    title: 'Bugs',
    short: 'Bugs',
    eyebrow: 'What We Found',
    blurb:
      'The defects logged, how they were rated, and the modules they were found in.',
    figure: String(defectSeverity.total),
    figureLabel: 'Bugs logged',
    stats: [
      { value: String(totals.failed), label: 'Failures observed' },
      { value: String(defectSeverity.high), label: 'High severity' },
    ],
  },
  {
    path: '/summary',
    index: '04',
    title: 'Test Summary Report',
    short: 'Summary',
    eyebrow: 'The Result, Measured',
    blurb:
      'What the run actually measured against what it set out to achieve, and which of the identified risks materialised.',
    figure: `${totals.passRate}%`,
    figureLabel: 'Pass rate of executed cases',
    stats: [
      { value: `${notMetCriteria} of ${exitCriteria.length}`, label: 'Exit criteria not met' },
      { value: `${riskRegister.length} of ${riskRegister.length}`, label: 'Risks materialised' },
    ],
  },
];

/**
 * The dashboard sits deliberately outside `detailPages`: The Work grid holds
 * the four delivered artefacts and nothing else, and this is a way of looking
 * at one of them rather than a fifth artefact. It is reached by the button on
 * the test summary report, so it never needs a card.
 */
export const dashboardPage: DetailPage = {
  path: '/dashboard',
  index: '04a',
  title: 'Summary Dashboard',
  short: 'Dashboard',
  eyebrow: 'Figures, Module by Module',
  blurb:
    'The same test summary figures, one module at a time: counts, rates and totals, with no written detail.',
  figure: String(moduleStories.length),
  figureLabel: 'Modules to inspect',
  stats: [
    { value: String(totals.cases), label: 'Cases written' },
    { value: String(defectSeverity.total), label: 'Defects logged' },
  ],
};

export const findDetailPage = (path: string): DetailPage | undefined =>
  detailPages.find((page) => page.path === path);

/**
 * Every page the router can land on, which is the four in The Work plus the
 * dashboard. Routing must not use findDetailPage: the dashboard is absent
 * from detailPages on purpose, so looking it up there resolves to nothing
 * and the app falls through to the home page.
 */
export const findRoutablePage = (path: string): DetailPage | undefined =>
  [...detailPages, dashboardPage].find((page) => page.path === path);

/** Re-exported so pages can show the same roll-ups without re-deriving them. */
export const siteTotals = { totals, defectSeverity, staticSeverity, areaCount, qualityMetrics };
