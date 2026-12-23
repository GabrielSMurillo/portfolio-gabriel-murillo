export const dynamic = 'force-dynamic';

export const GET = () =>
  Response.json({ status: 'healthy' }, { headers: { 'Cache-Control': 'no-store' } });
