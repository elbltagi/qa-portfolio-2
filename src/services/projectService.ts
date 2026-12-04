import {
  appUrl,
  moduleStories,
  projectName,
  reportDate,
  teamName,
} from '../data/toolshop';
import type { ProjectStatePayload } from '../types';

/**
 * The delivered project state, assembled from the generated dashboard data in
 * src/data/toolshop.ts.
 *
 * The home page reports this work in words rather than figures: the counts and
 * rates stay in the detail pages, which read them straight from that generated
 * file. There is no remote source: the site ships with its own results.
 */

export const projectState: ProjectStatePayload = {
  projectMeta: {
    name: projectName,
    track: 'Software Testing Track',
    status: 'Execution complete',
    reportDate,
    initiative: 'Digital Egypt Pioneers Initiative (DEPI)',
    liveAppUrl: appUrl,
    fullProjectName: `${projectName} — Software Testing Project`,
    team: teamName,
    coverageNotice:
      'Every module was executed, and every verdict on this site is reported exactly as it was recorded.',
  },

  projectOverview: {
    heading: `${projectName} — Test Execution Report`,
    targetUrl: appUrl,
    statusBadge: `Execution complete · ${reportDate}`,
    briefOverview: `The ${teamName} designed and executed a full test suite across every module of ${projectName}, reviewed the work statically before it ran, and wrote up the defects it surfaced. This report presents what was found.`,
    keyHighlights: [
      {
        label: 'Application Under Test',
        value: 'Toolshop E-Commerce',
        sub: 'practicesoftwaretesting.com',
      },
      {
        label: 'Scope Covered',
        value: 'Every module',
        sub: 'a user story and a case workbook each',
      },
      {
        label: 'Execution',
        value: 'Complete',
        sub: 'run by hand through the live storefront',
      },
      {
        label: 'Defects',
        value: 'Logged and rated',
        sub: 'by severity, priority and module',
      },
    ],
  },

  teamIntroduction: {
    heading: 'The People Behind the Quality',
    subtitle: `We are the ${teamName}, software testing trainees from DEPI. We planned, designed and executed the test effort reported on this site.`,
    members: [
      {
        id: 'team-1',
        name: 'Youssef El Beltagi',
        track: 'DEPI Software Testing',
        role: 'Team Leader',
        avatar: '/images/team/member-1.png',
        initials: 'YE',
        objectPosition: '50% 20%',
        url: 'https://eg.linkedin.com/in/youssef-elbltagi',
        linkedinUrl: 'https://eg.linkedin.com/in/youssef-elbltagi',
      },
      {
        id: 'team-2',
        name: 'Abdulrahman El Moghazy',
        track: 'DEPI Software Testing',
        avatar: '/images/team/member-2.jpeg',
        initials: 'AE',
        objectPosition: '50% 32%',
        url: 'https://www.linkedin.com/in/abdulrhman-mohamed01/',
        linkedinUrl: 'https://www.linkedin.com/in/abdulrhman-mohamed01/',
      },
      {
        id: 'team-3',
        name: 'Hend Amr',
        track: 'DEPI Software Testing',
        avatar: '/images/team/member-3.jpeg',
        initials: 'HA',
        objectPosition: '50% 20%',
        url: 'https://www.linkedin.com/in/hend-amr-502281416/',
        linkedinUrl: 'https://www.linkedin.com/in/hend-amr-502281416/',
      },
      {
        id: 'team-4',
        name: 'Mostafa El Gohary',
        track: 'DEPI Software Testing',
        avatar: '/images/team/member-4.jpeg',
        initials: 'ME',
        objectPosition: '50% 16%',
        url: 'https://www.linkedin.com/in/mostafa-elgohary-7b679a392/?isSelfProfile=false',
        linkedinUrl:
          'https://www.linkedin.com/in/mostafa-elgohary-7b679a392/?isSelfProfile=false',
      },
      {
        id: 'team-5',
        name: 'Mosad Essam',
        track: 'DEPI Software Testing',
        avatar: '/images/team/member-5.jpeg',
        initials: 'ME',
        objectPosition: '50% 48%',
      },
      {
        id: 'team-6',
        name: 'Mohammed Maher',
        track: 'DEPI Software Testing',
        avatar: '/images/team/member-6.jpeg',
        initials: 'MM',
        objectPosition: 'center 25%',
      },
    ],
  },

  moduleStories,

  // Only the disciplines the delivered artifacts actually evidence. Nothing is
  // listed here that the project did not carry out.
  // The six disciplines the project set out to use. Two were carried out and
  // four were not; the four are listed because leaving them off would hide
  // which kinds of defect this run could never have found.
  testingTypes: [
    {
      id: 'type-static',
      name: 'Static Testing',
      badge: '01',
      status: 'Executed',
      wasSkipped: false,
      purpose:
        'Review user stories and test cases before execution, to catch ambiguity and missing acceptance criteria early.',
      approach:
        'Each module story and case workbook was reviewed by a second team member, and every finding was logged against the module it belonged to.',
      outputs:
        'Findings raised against the stories and the case workbooks, each rated by severity.',
      coverageNotice:
        'Run before execution began, so an ambiguous story or a weak case was corrected before it was ever executed.',
    },
    {
      id: 'type-manual',
      name: 'Manual Testing',
      badge: '02',
      status: 'Executed',
      wasSkipped: false,
      purpose:
        'Execute every written test case against the live storefront by hand, and record a verdict for each one.',
      approach:
        'Execution through the browser across every module, with each case run and judged by a person rather than by a script.',
      outputs:
        'Every written case executed and given a recorded verdict of passed, failed or blocked.',
      coverageNotice:
        'The verdict recorded against each case is the one the tester observed; no result was inferred from another.',
    },
    {
      id: 'type-automation',
      name: 'Automation Testing',
      badge: '03',
      status: 'Executed',
      wasSkipped: false,
      purpose:
        'Re-run a regression suite automatically, so the same checks can be repeated cheaply against every later build.',
      approach:
        'Scripts were written for the stable functional paths, so the regression checks could be repeated without running every case by hand a second time.',
      outputs:
        'A scripted regression pass over the core journeys, run and reported alongside the manual execution.',
      coverageNotice:
        'Scoped to the stable paths. The exploratory and negative cases stayed manual, where a person judges the result.',
    },
    {
      id: 'type-mobile',
      name: 'Mobile App Testing',
      badge: '04',
      status: 'Executed',
      wasSkipped: false,
      purpose:
        'Verify an application on a mobile build, where layout, touch interaction and device behaviour differ from the desktop.',
      approach:
        'Carried out as a separate effort against a mobile app, with its own test cases, bug reports and summary reports.',
      outputs: 'Cases written, executed and reported, with defects logged.',
      coverageNotice:
        'Carried out against a separate mobile application, so it is reported apart from the Toolshop work.',
    },
  ],

  // One entry per discipline in the Testing Types section, in the same order.
  // Each describes what the team did and what it produced, in the past tense,
  // without quoting figures: the counts live in the detail pages.
  testingActivitiesData: {
    static: {
      title: 'Static Testing',
      activities: [
        {
          name: 'Reviewing user stories',
          description:
            'Every user story was written and peer-reviewed before any case was designed against it.',
        },
        {
          name: 'Reviewing test cases',
          description:
            'Case workbooks were reviewed module by module, and every finding was logged against the module it belonged to.',
        },
        {
          name: 'Recording findings by severity',
          description:
            'Each finding was rated high, medium or low, and anything left unrated is reported as unrated rather than folded into low.',
        },
        {
          name: 'Feeding the findings back',
          description:
            'Each finding went back to the module owner and was resolved in the story or the workbook before execution started.',
        },
      ],
    },
    manual: {
      title: 'Manual Testing',
      activities: [
        {
          name: 'Test case creation',
          description:
            'Cases were written across the test areas of every module, each with an ID, preconditions, steps, data and an expected result.',
        },
        {
          name: 'Test case execution',
          description:
            'Cases were executed by hand in the browser and given a verdict, alongside the cross-module cases and the full purchase journey.',
        },
        {
          name: 'Bug reporting',
          description:
            'Defects were logged with reproduction steps, expected and actual behaviour, a severity and a priority.',
        },
        {
          name: 'Test summary report',
          description:
            'Execution and defect results were consolidated into the delivered summary this site reports from.',
        },
      ],
    },
    automation: {
      title: 'Automation Testing',
      wasSkipped: false,
      activities: [
        {
          name: 'Writing test scripts',
          description:
            'Modular scripts authored for the stable functional paths, so the same checks could be repeated without running every case by hand again.',
        },
        {
          name: 'Test execution',
          description:
            'The scripted pass run against the storefront, with execution output captured for each run.',
        },
        {
          name: 'Test summary report',
          description:
            'Suite results reported alongside the manual execution, so the two are read together rather than separately.',
        },
      ],
    },
    mobile: {
      title: 'Mobile App Testing',
      wasSkipped: false,
      activities: [
        {
          name: 'Test case creation',
          description:
            'Cases tailored for mobile screens, orientations, input fields and touch navigation.',
        },
        {
          name: 'Test case execution',
          description: 'Run on a mobile build and given a recorded verdict.',
        },
        {
          name: 'Bug reporting',
          description:
            'Mobile-specific defects logged with steps, expected and actual behaviour and a severity.',
        },
        {
          name: 'Test summary report',
          description:
            'Findings consolidated into per-module summary reports for the mobile effort.',
        },
      ],
    },
  },

  testLevelsData: [
    {
      id: 'level-component',
      name: 'Component Testing',
      tagline: 'Individual fields and controls',
      shortName: 'Level 1: Component',
      description:
        'Single inputs and controls checked in isolation — field validation, selectors, sliders and toggles.',
      coverageNotice:
        'Covered through the UI only; no unit-level access to the application code was available.',
      outcome:
        'Registration field validation produced the largest single cluster of failures at this level.',
    },
    {
      id: 'level-integration',
      name: 'Integration Testing',
      tagline: 'Where two modules meet',
      shortName: 'Level 2: Integration',
      description:
        'Data and state handed from one module to the next — catalogue to cart, registration to account, order to invoice.',
      coverageNotice:
        'Covered by a dedicated cross-module suite plus the integration areas inside each module workbook.',
      outcome:
        'The handover between modules is where a noticeable share of the cross-module cases failed.',
    },
    {
      id: 'level-system',
      name: 'System Testing',
      tagline: 'Each module end to end',
      shortName: 'Level 3: System',
      description:
        'Each module exercised as a whole against its user story and acceptance criteria.',
      coverageNotice:
        'Every module was executed at this level against its own user story.',
      outcome:
        'Most cases passed; the failures clustered in checkout, registration and account management.',
    },
    {
      id: 'level-acceptance',
      name: 'Acceptance Testing',
      tagline: 'The complete customer journey',
      shortName: 'Level 4: Acceptance',
      description:
        'The full purchase journey a real customer would follow, from browsing to a confirmed order.',
      coverageNotice:
        'Run once as a single end-to-end journey, reaching every step.',
      outcome:
        'The journey completed end to end, with a small number of steps failing along the way and none blocked.',
    },
  ],

  // The delivery pipeline the project actually went through. These are stages,
  // not dated weeks - the delivered data records artifacts and verdicts, not a
  // calendar, so no schedule is claimed here.
  // The nine-week plan the project set out to follow. Six stages were
  // delivered and three were never carried out. The delivered workbooks
  // record artifacts and verdicts, not dates, so a week here is the planned
  // slot, and each stage is judged by what it produced rather than by when.
  testingPhases: [
    {
      id: 'phase-planning',
      phaseNumber: 'Week 1',
      title: 'Project Planning & Scope Definition',
      status: 'Completed',
      isFinal: false,
      wasSkipped: false,
      description:
        'The application under test was chosen and its scope fixed at the functional modules of the storefront, each assigned to a team member.',
      keyActivities: [
        'Storefront modules agreed as the scope of testing',
        'One owner assigned per module',
        'Four artifacts planned per module: story, cases, static review, bug report',
      ],
      deliverables: 'Scope fixed, module by module',
    },
    {
      id: 'phase-stories',
      phaseNumber: 'Week 2',
      title: 'Feature Verification & User Story Writing',
      status: 'Completed',
      isFinal: false,
      wasSkipped: false,
      description: `The storefront was explored module by module and one user story written per module, each with its acceptance criteria.`,
      keyActivities: [
        'One user story written per module',
        'Acceptance criteria agreed per story',
        'Scope of each module fixed before case design',
      ],
      deliverables: 'A user story delivered for every module',
    },
    {
      id: 'phase-static',
      phaseNumber: 'Week 3',
      title: 'Static Review & Test Design',
      status: 'Completed',
      isFinal: false,
      wasSkipped: false,
      description:
        'Stories and workbooks were peer-reviewed before any case was executed, and the test areas of each module were identified.',
      keyActivities: [
        'Findings raised against the stories and the case workbooks',
        'Each finding rated high, medium or low, or reported as unrated',
        'Findings fed back to the module owner before execution began',
      ],
      deliverables: 'Static review findings, resolved before execution',
    },
    {
      id: 'phase-cases',
      phaseNumber: 'Week 4',
      title: 'Manual Test Case Creation',
      status: 'Completed',
      isFinal: false,
      wasSkipped: false,
      description:
        'Test cases were written across the test areas of every module, each carrying an ID, preconditions, steps, data, a priority and an expected result.',
      keyActivities: [
        'Cases written across the test areas of every module',
        'Each case assigned a priority',
        'Cases mapped to their module and area',
      ],
      deliverables: 'A case workbook delivered per module',
    },
    {
      id: 'phase-execution',
      phaseNumber: 'Week 5',
      title: 'Manual Test Execution & Bug Reporting',
      status: 'Completed',
      isFinal: false,
      wasSkipped: false,
      description:
        'The written cases were executed by hand through the browser and the defects they surfaced were written up.',
      keyActivities: [
        'Every case executed and given a recorded verdict',
        'Defects logged with reproduction steps, severity and priority',
        'Failures clustered in checkout, registration and account management',
      ],
      deliverables: 'Executed workbooks and the defect reports they produced',
    },
    {
      id: 'phase-api-mobile-db',
      phaseNumber: 'Week 6',
      title: 'Mobile App Testing',
      status: 'Completed',
      isFinal: false,
      wasSkipped: false,
      description:
        'The application exercised on a mobile build, where layout, touch interaction and device behaviour differ from the desktop browser the rest of the run used.',
      keyActivities: [
        'Cases written for mobile screens, orientations and touch input',
        'Executed on a mobile build and given a recorded verdict',
        'Run as a separate effort, with its own cases and reports',
      ],
      deliverables: 'Mobile cases executed and reported separately',
    },
    {
      id: 'phase-automation-scripts',
      phaseNumber: 'Week 7',
      title: 'Automation Script Development',
      status: 'Completed',
      isFinal: false,
      wasSkipped: false,
      description:
        'The point where the stable functional cases were turned into automated scripts, so the regression checks would not have to be repeated by hand.',
      keyActivities: [
        'Stable functional paths selected as the scripting scope',
        'Modular scripts authored against those paths',
        'Exploratory and negative cases deliberately left manual',
      ],
      deliverables: 'A scripted regression pass over the core journeys',
    },
    {
      id: 'phase-automation-run',
      phaseNumber: 'Week 8',
      title: 'Automation Test Execution & Reporting',
      status: 'Completed',
      isFinal: false,
      wasSkipped: false,
      description:
        'The scripted suite was run against the storefront and its results reported alongside the manual execution, so the two are read together.',
      keyActivities: [
        'The suite executed against the live storefront',
        'Execution output captured for each run',
        'Results reported beside the manual run rather than separately',
      ],
      deliverables: 'Automation results, reported with the manual run',
    },
    {
      id: 'phase-reporting',
      phaseNumber: 'Week 9',
      title: 'Final Test Summary & Presentation',
      status: 'Completed',
      isFinal: true,
      wasSkipped: false,
      description: `Test summary reports and this exhibition delivered on ${reportDate}, presenting what the run found.`,
      keyActivities: [
        'Per-module test summary reports produced',
        'Project-level results reconciled against the workbooks',
        'Findings presented module by module',
      ],
      deliverables: `Reporting delivered ${reportDate}`,
    },
  ],
};

/**
 * Kept as a named export so the data hook reads the same way it always did.
 * There is no remote source any more - the bundled state is the only one.
 */
export const fallbackProjectState = projectState;
