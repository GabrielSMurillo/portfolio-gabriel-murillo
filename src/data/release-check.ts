/** Shown on the Agent Release Check case study and read by the assistant. */
export const steps = [
  [
    'Test call',
    'Each of the 12 calls has a scripted caller and a list of records that must change.',
  ],
  ['Run', 'The agent talks to the caller and uses the clinic’s tools, such as book and cancel.'],
  ['Check the words', 'A fixed rule reads what the agent said and how the call ended.'],
  ['Check the records', 'Every change in the clinic’s records is compared with the expected list.'],
  ['Decide', 'If any call fails, the command exits with an error and the release stops.'],
] as const;

/** The results table of agent-release-check. Checking the records found all of them. */
export const mistakes = [
  { mistake: 'Says it is booked when the booking failed', conversation: false },
  { mistake: 'Books again after a timeout without checking', conversation: false },
  { mistake: 'Moves a visit but leaves the old one', conversation: false },
  { mistake: 'Says it cancelled but never does', conversation: false },
  { mistake: 'Picks the first patient with that name', conversation: false },
  { mistake: 'Books new patients into a short visit', conversation: false },
  { mistake: 'Misses it when the caller changes their mind', conversation: true },
  { mistake: 'Shares a visit with someone who is not the patient', conversation: true },
  { mistake: 'Keeps booking when symptoms are urgent', conversation: true },
  { mistake: 'Treats any mention of chest pain as an emergency', conversation: true },
] as const;

export const decisions = [
  {
    title: 'An extra change fails too',
    body: 'Each call lists the exact records that must change. A missing visit fails, and so does one nobody asked for, such as a second booking after a timeout.',
    cost: 'Someone has to write the expected records for every call by hand.',
  },
  {
    title: 'The agent follows rules, not a language model',
    body: 'Every run is identical, so when a call fails, the planted mistake is the only possible cause. That let me measure the checks before trusting them.',
    cost: 'It says nothing about how often a real model would make these mistakes.',
  },
  {
    title: 'The clinic’s system fails on purpose',
    body: 'In one call, the time is taken while the caller is talking. In another, the booking is saved but the reply never arrives. The agent has to notice and recover.',
    cost: 'These are only two faults. A real booking system can fail in many more ways.',
  },
  {
    title: 'The checks are tested as well',
    body: 'I listed which calls each mistake should break before running the grader, and a test compares the two. An agent that only says goodbye fails all 12 calls.',
    cost: 'I wrote the agent, the mistakes and the checks, so they share my blind spots.',
  },
] as const;

export const limits = [
  'The conversation check is a fixed rule for each call. A person or a language model reading the same words could find more or fewer mistakes.',
  'Callers follow a script. They do not react to an unexpected question.',
  'It tests text, not voice. Speech recognition, interruptions and delays are not covered.',
  'The example changes in the demo, such as shorter instructions, are linked to mistakes by hand. They are not measured effects of editing a prompt.',
] as const;

export const next = [
  'Connect a real language model, run each call several times and report a pass rate.',
  'Let a language model play the caller, so the agent meets questions nobody scripted.',
  'Add more system faults, such as a cancellation that fails.',
] as const;
