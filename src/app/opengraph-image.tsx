import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { ImageResponse } from 'next/og';
import { TAGLINE } from '@/utils/constants';

export const alt = 'Gabriel Murillo, AI & Data Engineer';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

export default async function OpengraphImage() {
  const logo = await readFile(join(process.cwd(), 'public/img/logo.svg'), 'base64');
  return new ImageResponse(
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
      <div style={{ display: 'flex', alignItems: 'center', gap: 28, fontSize: 40 }}>
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img src={`data:image/svg+xml;base64,${logo}`} alt="" width={130} height={130} />
        Gabriel Murillo
      </div>
      <div style={{ display: 'flex', flexDirection: 'column' }}>
        <div style={{ display: 'flex', fontSize: 92, fontWeight: 700 }}>AI & Data Engineer</div>
        <div style={{ display: 'flex', fontSize: 44, color: '#34d399', marginTop: 16 }}>
          {TAGLINE}
        </div>
      </div>
      <div style={{ display: 'flex', fontSize: 30, color: '#cbd5e1' }}>
        Agents, evals and guardrails | GCP data | HealthTech | Bogotá, US hours
      </div>
    </div>,
    size
  );
}
