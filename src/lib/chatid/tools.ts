import { KNOWLEDGE } from './knowledge.generated'

const READ_ONLY = { readOnlyHint: true, destructiveHint: false, idempotentHint: true, openWorldHint: false }

export const TOOLS = [
  {
    name: 'list_idc_resources',
    title: 'List IDC resources',
    description:
      'List the instructional design frameworks, templates, and guides available from Instructional Design Central, with an id and one-line summary for each. Use the id with get_idc_resource.',
    inputSchema: {
      type: 'object',
      properties: {
        type: {
          type: 'string',
          enum: ['framework', 'template', 'guide'],
          description: 'Optional filter by resource type.',
        },
      },
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: 'get_idc_resource',
    title: 'Get IDC resource',
    description:
      'Get the full text of one Instructional Design Central framework, template, or guide by id (for example: addie, blooms-taxonomy, needs-analysis, design-document, evaluation-plan, careers).',
    inputSchema: {
      type: 'object',
      properties: { id: { type: 'string', description: 'Resource id from list_idc_resources.' } },
      required: ['id'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
  {
    name: 'search_idc_knowledge',
    title: 'Search IDC knowledge',
    description:
      'Search Instructional Design Central knowledge (ID models, learning theory, templates, objectives, evaluation, accessibility, AI in ID, careers and salary) and return the most relevant sections.',
    inputSchema: {
      type: 'object',
      properties: {
        query: { type: 'string', description: 'What to look for, in plain words.' },
        limit: { type: 'integer', minimum: 1, maximum: 8, description: 'Maximum sections to return (default 4).' },
      },
      required: ['query'],
      additionalProperties: false,
    },
    annotations: READ_ONLY,
  },
] as const

type ToolResult = { content: { type: 'text'; text: string }[]; isError?: boolean }

const text = (t: string, isError = false): ToolResult => ({ content: [{ type: 'text', text: t }], ...(isError ? { isError } : {}) })

function listResources(args: Record<string, unknown>): ToolResult {
  const type = typeof args.type === 'string' ? args.type : undefined
  const docs = KNOWLEDGE.filter((d) => !type || d.type === type)
  return text(docs.map((d) => `- ${d.id} (${d.type}): ${d.title} — ${d.summary}`).join('\n'))
}

function getResource(args: Record<string, unknown>): ToolResult {
  const id = String(args.id ?? '').trim().toLowerCase()
  const doc = KNOWLEDGE.find((d) => d.id === id)
  if (!doc) {
    return text(`No resource with id "${id}". Available ids: ${KNOWLEDGE.map((d) => d.id).join(', ')}`, true)
  }
  return text(`${doc.body}\n\nSource: Instructional Design Central (https://www.instructionaldesigncentral.com)`)
}

const STOP = new Set(['the', 'a', 'an', 'and', 'or', 'of', 'to', 'for', 'in', 'on', 'how', 'what', 'is', 'do', 'i', 'my', 'with', 'about'])

function searchKnowledge(args: Record<string, unknown>): ToolResult {
  const query = String(args.query ?? '').toLowerCase()
  const limit = Math.min(Math.max(Number(args.limit) || 4, 1), 8)
  const terms = query.split(/[^a-z0-9']+/).filter((t) => t.length > 1 && !STOP.has(t))
  if (!terms.length) return text('Please provide a search query with a few keywords.', true)

  const sections = KNOWLEDGE.flatMap((doc) =>
    doc.body.split(/\n(?=## )/).map((section) => ({ doc, section, hay: section.toLowerCase() })),
  )
  // Rare terms count more than common ones like "learning" (inverse document frequency).
  const idf = new Map(
    terms.map((t) => {
      const df = sections.filter((s) => s.hay.includes(t)).length
      return [t, Math.log(1 + sections.length / (1 + df))]
    }),
  )
  const phrases = terms.slice(1).map((t, i) => `${terms[i]} ${t}`)
  const scored = sections
    .map(({ doc, section, hay }) => {
      const head = (doc.title + ' ' + doc.summary + ' ' + section.split('\n')[0]).toLowerCase()
      let score = 0
      for (const t of terms) {
        const w = idf.get(t) ?? 1
        score += w * (Math.min(hay.split(t).length - 1, 5) + (head.includes(t) ? 4 : 0))
      }
      for (const p of phrases) if (hay.includes(p) || head.includes(p)) score += 6
      return { doc, section, score }
    })
    .filter((s) => s.score > 0)
    .sort((a, b) => b.score - a.score)
    .slice(0, limit)

  if (!scored.length) return text(`No matching IDC knowledge for "${args.query}". Try list_idc_resources.`)
  return text(
    scored.map((s) => `### From "${s.doc.title}" (id: ${s.doc.id})\n${s.section.trim()}`).join('\n\n---\n\n'),
  )
}

export function callTool(name: string, args: Record<string, unknown>): ToolResult {
  switch (name) {
    case 'list_idc_resources':
      return listResources(args)
    case 'get_idc_resource':
      return getResource(args)
    case 'search_idc_knowledge':
      return searchKnowledge(args)
    default:
      throw new Error(`Unknown tool: ${name}`)
  }
}
