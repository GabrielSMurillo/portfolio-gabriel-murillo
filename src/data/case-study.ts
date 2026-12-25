/** Shown on the case study page and read by the assistant. */
export const steps = [
  [
    'Guardrails',
    'Check the role, then block personal data and prompt injection before any tool runs.',
  ],
  [
    'Budget',
    'Pick a Gemini model and reserve the estimated cost. Reject the request if it exceeds the cap.',
  ],
  ['Retrieval', 'Fetch recruiting studies from ClinicalTrials.gov and abstracts from PubMed.'],
  ['Rules', 'Check age, condition, kidney function, and performance status in plain Python.'],
  ['Agents', 'Two Google ADK agents explain the verdicts and summarize the evidence.'],
  ['Citation check', 'Discard the answer if it cites a trial or article that was not retrieved.'],
];

export const decisions = [
  {
    title: 'Rules decide, the model explains',
    body: 'Eligibility is computed by a rule engine, and the agents are told never to change a verdict. The verdict shown for each trial comes from the rules, so it is repeatable and testable.',
    cost: 'The rules cover only a few structured criteria. Most of a real protocol is free text.',
  },
  {
    title: 'A live trial is never called "eligible"',
    body: 'Real protocols list many criteria the rules cannot read. For live trials, the best possible verdict is "potential match", and the interface says how many criteria still need review.',
    cost: 'The answer is less impressive, but it does not claim something the system did not check.',
  },
  {
    title: 'Unsupported citations discard the whole answer',
    body: 'Every trial and article ID in the final text is compared with what was retrieved. One unknown ID is enough to replace the answer with a summary built without the model.',
    cost: 'This proves that a source was retrieved, not that it supports the sentence next to it.',
  },
  {
    title: 'Every request has a cost limit and a deadline',
    body: 'The router reserves an estimate, then settles it with the tokens Gemini reports. Each run is limited to 4 model calls and 26 seconds, just under the 30-second limit of the web proxy.',
    cost: 'A slow model response ends in the fallback summary instead of a late answer.',
  },
];

export const limits = [
  'The CI evals run without a model key, so they test guardrails, rules, routing, and fallbacks. They do not grade the text Gemini writes.',
  'The eval set is small: 13 cases, and only one covers citation grounding.',
  'The role is chosen in the demo and is not tied to a login. A real deployment needs authentication.',
  'Personal data and prompt injection are detected with patterns. They catch known formats, not every case.',
  'The daily budget is kept in memory, so it resets when the service restarts.',
];

export const next = [
  'Add a scheduled eval that runs the live model and grades whether each citation supports its claim.',
  'Reduce model latency so fewer requests reach the deadline.',
  'Move the budget to a shared store and add authentication.',
];
