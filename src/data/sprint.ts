/** Shown on /sprint and read by the assistant. */
export const sprint = {
  name: 'Agent Production Readiness Sprint',
  promise:
    'In three weeks, you will know where it fails, have the worst failures fixed, and have tests that catch them if they come back.',
  terms: [
    ['3 weeks', 'From the day I have access'],
    ['1 agent, 1 workflow', 'Already built, in Python or TypeScript'],
    ['Free first call', 'We agree on the scope and price before starting'],
  ],
  deliverables: [
    [
      'Test set',
      'Up to 20 cases based on your real or expected failures, with pass criteria you approve.',
    ],
    [
      'Failure report',
      'What breaks, how serious it is, and what to fix first. It covers wrong answers, invented sources, prompt injection, data exposure and cost.',
    ],
    [
      'Fixes',
      'The three most important problems we agree on, delivered as pull requests to your repository.',
    ],
    ['Cost control', 'Token and cost logging for each request, plus a spending limit.'],
    [
      'Release check',
      'The test set runs in your CI, so a change that breaks the agent is caught before release.',
    ],
    ['Handover', 'A short guide and a recorded walkthrough. You own all the work.'],
  ],
  weeks: [
    ['Find', 'Kickoff call, test set and failure report.'],
    ['Fix', 'We choose the three fixes together, and I open the pull requests.'],
    ['Lock in', 'CI check, before-and-after results and handover.'],
  ],
  guarantee:
    'If the week 1 report shows nothing worth fixing, we stop there and you do not pay the rest.',
  updates: 'You get a written update twice a week and replies within one business day.',
  needs: [
    'Access to the repository and a test environment',
    'One person who can answer questions',
    'Test data with no real personal or patient records',
  ],
  excluded: [
    'Building a new agent or new features',
    'Legal or compliance certification, such as HIPAA',
    'Model and cloud usage, which is billed to your accounts',
  ],
} as const;

/** Rows from the results table of agent-release-check. */
export const sampleFailures = [
  { failure: 'Says it is booked when the booking failed', conversation: false },
  { failure: 'Books again after a timeout without checking', conversation: false },
  { failure: 'Picks the first patient with that name', conversation: false },
  { failure: 'Shares a visit with someone who is not the patient', conversation: true },
] as const;
