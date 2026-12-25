import { ImageResponse } from 'next/og';

export const alt = 'Gabriel Murillo: I build LLM agents that hold up in production';
export const size = { width: 1200, height: 630 };
export const contentType = 'image/png';

const beat = 'h70q14-28 28 0h18l9 16 17-128 19 163 12-51h21q19-44 40 0h46';

export default function OpengraphImage() {
  return new ImageResponse(
    <div
      style={{
        width: '100%',
        height: '100%',
        display: 'flex',
        flexDirection: 'column',
        justifyContent: 'space-between',
        padding: '64px 72px',
        background: '#fce4e1',
        color: '#1d1517',
      }}
    >
      <div style={{ display: 'flex', fontSize: 78, lineHeight: 1.08, letterSpacing: -2 }}>
        I build LLM agents that hold up in production
      </div>
      <svg width="1056" height="190" viewBox="0 0 1120 190">
        <path
          d={`M0 135${beat}${beat}${beat}${beat}`}
          fill="none"
          stroke="#b3182b"
          strokeWidth="7"
          strokeLinejoin="round"
        />
      </svg>
      <div style={{ display: 'flex', justifyContent: 'space-between', fontSize: 34 }}>
        <span>Gabriel Murillo</span>
        <span>AI & Data Engineer, Bogotá</span>
      </div>
    </div>,
    size,
  );
}
