import { ImageResponse } from 'next/og';

export const alt = 'Gabriel Murillo, AI & Data Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default function OpengraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: '100%',
          height: '100%',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
          padding: 80,
          background: '#0b1120',
          color: '#f8fafc',
        }}
      >
        <div style={{ display: 'flex', fontSize: 34, color: '#94a3b8' }}>Gabriel Santiago Murillo</div>
        <div style={{ display: 'flex', flexDirection: 'column' }}>
          <div style={{ display: 'flex', fontSize: 92, fontWeight: 700 }}>AI & Data Engineer</div>
          <div style={{ display: 'flex', fontSize: 44, color: '#34d399', marginTop: 16 }}>
            LLM agents that hold up in production
          </div>
        </div>
        <div style={{ display: 'flex', fontSize: 30, color: '#cbd5e1' }}>
          Agents, evals and guardrails | GCP data | HealthTech | Bogotá, US hours
        </div>
      </div>
    ),
    size
  );
}
