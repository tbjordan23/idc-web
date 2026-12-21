// ChatID MCP server: a free, read-only, no-auth Model Context Protocol endpoint (Streamable HTTP, stateless JSON).
// Serves Instructional Design Central frameworks, templates, and guides to the ChatID ChatGPT plugin.
import { NextResponse } from 'next/server'
import { TOOLS, callTool } from '@/lib/chatid/tools'

export const dynamic = 'force-dynamic'

const SUPPORTED_VERSIONS = ['2025-11-25', '2025-06-18', '2025-03-26', '2024-11-05']
const SERVER_INFO = { name: 'chatid-idc', title: 'ChatID by Instructional Design Central', version: '1.0.0' }
const INSTRUCTIONS =
  'Instructional Design Central knowledge for ChatID. Use search_idc_knowledge or get_idc_resource to ground instructional design answers and documents in IDC frameworks and templates.'

type JsonRpcRequest = { jsonrpc?: string; id?: string | number | null; method?: string; params?: Record<string, unknown> }

const rpcError = (id: JsonRpcRequest['id'], code: number, message: string) => ({
  jsonrpc: '2.0',
  id: id ?? null,
  error: { code, message },
})

function handle(msg: JsonRpcRequest): object | null {
  const { id, method, params = {} } = msg
  const isNotification = id === undefined || id === null

  if (msg.jsonrpc !== '2.0' || typeof method !== 'string') {
    return isNotification ? null : rpcError(id, -32600, 'Invalid Request')
  }
  if (method.startsWith('notifications/')) return null

  try {
    switch (method) {
      case 'initialize': {
        const requested = String(params.protocolVersion ?? '')
        const protocolVersion = SUPPORTED_VERSIONS.includes(requested) ? requested : SUPPORTED_VERSIONS[0]
        return {
          jsonrpc: '2.0',
          id,
          result: { protocolVersion, capabilities: { tools: { listChanged: false } }, serverInfo: SERVER_INFO, instructions: INSTRUCTIONS },
        }
      }
      case 'ping':
        return { jsonrpc: '2.0', id, result: {} }
      case 'tools/list':
        return { jsonrpc: '2.0', id, result: { tools: TOOLS } }
      case 'tools/call': {
        const name = String(params.name ?? '')
        if (!TOOLS.some((t) => t.name === name)) return rpcError(id, -32602, `Unknown tool: ${name}`)
        const args = (params.arguments as Record<string, unknown>) ?? {}
        return { jsonrpc: '2.0', id, result: callTool(name, args) }
      }
      case 'resources/list':
        return { jsonrpc: '2.0', id, result: { resources: [] } }
      case 'prompts/list':
        return { jsonrpc: '2.0', id, result: { prompts: [] } }
      default:
        return isNotification ? null : rpcError(id, -32601, `Method not found: ${method}`)
    }
  } catch (err) {
    return isNotification ? null : rpcError(id, -32603, err instanceof Error ? err.message : 'Internal error')
  }
}

export async function POST(req: Request) {
  let body: unknown
  try {
    body = await req.json()
  } catch {
    return NextResponse.json(rpcError(null, -32700, 'Parse error'), { status: 400 })
  }

  if (Array.isArray(body)) {
    const replies = body.map((m) => handle(m as JsonRpcRequest)).filter(Boolean)
    return replies.length ? NextResponse.json(replies) : new NextResponse(null, { status: 202 })
  }
  const reply = handle(body as JsonRpcRequest)
  return reply ? NextResponse.json(reply) : new NextResponse(null, { status: 202 })
}

// Stateless server: no server-initiated stream and no sessions to end.
export async function GET() {
  return new NextResponse('ChatID MCP endpoint. Send JSON-RPC requests with POST.', {
    status: 405,
    headers: { Allow: 'POST' },
  })
}

export async function DELETE() {
  return new NextResponse(null, { status: 405, headers: { Allow: 'POST' } })
}
