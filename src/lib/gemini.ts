const MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';

/** Sends one request to Gemini and returns its raw text. Throws an error that holds no visitor text. */
export async function generate(key: string, body: object, timeoutMs: number): Promise<string> {
  const response = await fetch(
    `https://generativelanguage.googleapis.com/v1beta/models/${MODEL}:generateContent`,
    {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', 'x-goog-api-key': key },
      body: JSON.stringify(body),
      signal: AbortSignal.timeout(timeoutMs),
    }
  );
  if (!response.ok) throw new ModelStatusError(response.status);
  const data = await response.json();
  const parts: { text?: string; thought?: boolean }[] = data.candidates?.[0]?.content?.parts ?? [];
  return parts.map((p) => (p.thought ? '' : (p.text ?? ''))).join('');
}

export class ModelStatusError extends Error {
  constructor(readonly status: number) {
    super(`Model returned ${status}`);
  }
}
