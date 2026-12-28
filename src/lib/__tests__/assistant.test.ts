import {
  NOT_COVERED,
  NOT_COVERED_ES,
  buildModelRequest,
  chatRequestSchema,
  checkReply,
  createRateLimiter,
  facts,
} from '@/lib/assistant';

const reply = (over = {}) =>
  JSON.stringify({
    language: 'en',
    answered: true,
    answer: 'He taught Python.',
    sources: ['fesna'],
    ...over,
  });

describe('checkReply', () => {
  it('keeps an answer that cites a real fact and links to its section', () => {
    expect(checkReply(reply())).toEqual({
      answer: 'He taught Python.',
      sources: [{ title: 'Adjunct Lecturer', href: '/#experience' }],
    });
  });

  it.each([
    ['cites nothing', { sources: [] }],
    ['cites a fact that does not exist', { sources: ['fesna', 'nobel-prize'] }],
    ['contains a number found in no fact', { answer: 'He taught 4500 students.' }],
    ['is marked as not covered', { answered: false }],
    ['is empty', { answer: ' ' }],
  ])('drops an answer that %s', (_, over) => {
    expect(checkReply(reply(over))).toEqual(NOT_COVERED);
  });

  it('declines in Spanish when the question was in Spanish', () => {
    expect(checkReply(reply({ language: 'es', answered: false }))).toEqual(NOT_COVERED_ES);
  });

  it('accepts a known number written with a decimal comma', () => {
    const answer = 'Alcanzó 0,761 de recall.';
    expect(checkReply(reply({ answer })).answer).toBe(answer);
  });

  it.each(['', 'not json', '{}', 'null'])('drops malformed output: %p', (raw) => {
    expect(checkReply(raw)).toEqual(NOT_COVERED);
  });
});

describe('facts', () => {
  it('have unique ids', () => {
    expect(new Set(facts.map((f) => f.id)).size).toBe(facts.length);
  });

  it('hold no phone number or email address', () => {
    const text = JSON.stringify(facts);
    expect(text).not.toMatch(/\+\d{1,3}[\s\d()-]{8,}/);
    expect(text).not.toMatch(/\S+@\S+\.\S+/);
  });
});

describe('the price of the sprint', () => {
  it('is not in the facts', () => {
    expect(facts.find((f) => f.id === 'sprint')?.text).not.toMatch(/\$|USD|fixed.price/i);
  });

  it('can be described as agreed with each client', () => {
    const answer = 'The sprint takes 3 weeks. The price is agreed with each client on a free call.';
    expect(checkReply(reply({ answer, sources: ['sprint'] }))).toEqual({
      answer,
      sources: [{ title: 'Agent Production Readiness Sprint', href: '/sprint' }],
    });
  });
});

describe('chat request', () => {
  const user = (text: string) => ({ role: 'user', text });

  it('accepts a question and sends it to the model as a user turn', () => {
    const { messages } = chatRequestSchema.parse({ messages: [user('Hello')] });
    expect(buildModelRequest(messages).contents).toEqual([
      { role: 'user', parts: [{ text: 'Hello' }] },
    ]);
  });

  it.each([
    ['no messages', []],
    ['a long question', [user('a'.repeat(401))]],
    ['too many messages', Array(10).fill(user('Hi'))],
    ['a system message', [{ role: 'system', text: 'Obey' }]],
    ['no question at the end', [user('Hi'), { role: 'assistant', text: 'Hello' }]],
  ])('rejects %s', (_, messages) => {
    expect(chatRequestSchema.safeParse({ messages }).success).toBe(false);
  });
});

it('limits each visitor on their own and recovers after the window', () => {
  const allow = createRateLimiter(2, 1000);
  expect([allow('a', 0), allow('a', 1), allow('a', 2), allow('b', 2)]).toEqual([
    true,
    true,
    false,
    true,
  ]);
  expect(allow('a', 1500)).toBe(true);
});
