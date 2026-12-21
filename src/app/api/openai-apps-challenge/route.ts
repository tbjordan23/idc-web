// Serves the OpenAI plugin domain-verification token at /.well-known/openai-apps-challenge
// (rewritten here in next.config). Set OPENAI_APPS_CHALLENGE in Railway to the token from the OpenAI dashboard.
export const dynamic = 'force-dynamic'

export async function GET() {
  const token = process.env.OPENAI_APPS_CHALLENGE?.trim()
  if (!token) return new Response('Not configured', { status: 404 })
  return new Response(token, { headers: { 'Content-Type': 'text/plain; charset=utf-8', 'Cache-Control': 'no-store' } })
}
