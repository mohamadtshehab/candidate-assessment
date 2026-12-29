export const config = { path: '/collect' };

export default function collect(request) {
  if (request.method !== 'POST') {
    return new Response(null, { status: 405, headers: { Allow: 'POST' } });
  }

  // Acknowledge the exercise event without storing it.
  return new Response(null, {
    status: 204,
    headers: { 'Cache-Control': 'no-store' }
  });
}
