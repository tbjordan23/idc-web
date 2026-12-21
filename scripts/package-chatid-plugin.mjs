// Packages the ChatID plugin for upload at https://platform.openai.com/plugins
// Output: dist/idc-chatid-<version>.zip
// Copies the shared knowledge files into each skill's references/ folder so skills also work offline.
import { cpSync, mkdirSync, readFileSync, rmSync, writeFileSync, existsSync } from 'node:fs'
import { join, dirname } from 'node:path'
import { fileURLToPath } from 'node:url'
import { execFileSync } from 'node:child_process'

const root = join(dirname(fileURLToPath(import.meta.url)), '..')
const src = join(root, 'chatid-plugin')
const manifest = JSON.parse(readFileSync(join(src, '.codex-plugin', 'plugin.json'), 'utf8'))

// --- Validate against OpenAI's published submission limits ---
const i = manifest.interface
const errors = []
const check = (cond, msg) => cond || errors.push(msg)
check(/^[a-z0-9-]{1,64}$/.test(manifest.name), 'name must be kebab-case, max 64 chars')
check(manifest.version && manifest.description && manifest.author?.name, 'version, description, author.name required')
check(i.displayName?.length <= 30, `displayName > 30 chars (${i.displayName?.length})`)
check(i.shortDescription?.length <= 30, `shortDescription > 30 chars (${i.shortDescription?.length})`)
check(i.longDescription?.length <= 4000, 'longDescription > 4000 chars')
check(i.developerName?.length <= 80, 'developerName > 80 chars')
check((manifest.keywords ?? []).length <= 25, 'max 25 keywords')
check(Array.isArray(i.defaultPrompt) && i.defaultPrompt.length <= 3, 'max 3 default prompts')
check(i.defaultPrompt.every((p) => p.length <= 128), 'default prompts max 128 chars')
check(i.category && Array.isArray(i.capabilities), 'category and capabilities required')
for (const k of ['websiteURL', 'supportURL', 'privacyPolicyURL', 'termsOfServiceURL']) {
  check(i[k]?.startsWith('https://'), `${k} must be https`)
}
for (const k of ['logo', 'composerIcon']) check(existsSync(join(src, i[k])), `${k} file missing`)
check(manifest.mcpServers === './.mcp.json', 'plugin.json must point mcpServers to ./.mcp.json')
const mcpServers = Object.values(JSON.parse(readFileSync(join(src, '.mcp.json'), 'utf8')).mcpServers ?? {})
check(mcpServers.length > 0, '.mcp.json declares no servers')
const review = manifest.extensions?.['com.openai']?.review
check(review?.test_cases?.positive?.length === 5, 'review needs exactly 5 positive test cases')
check(review?.test_cases?.negative?.length === 3, 'review needs exactly 3 negative test cases')
check(
  (review?.test_cases?.positive ?? []).every((c) => c.description && c.prompt && c.tools_triggered && c.expected_behavior),
  'positive test cases need description, prompt, tools_triggered, expected_behavior',
)
if (!review?.demo_recording_url) console.warn('Warning: review.demo_recording_url is not set yet (required before submitting for review).')
check(
  mcpServers.every((s) => s.extensions?.['com.openai']?.auth?.type),
  'each MCP server needs extensions.com.openai.auth.type',
)
if (errors.length) {
  console.error('Manifest problems:\n- ' + errors.join('\n- '))
  process.exit(1)
}

// --- Map knowledge files to skills ---
const K = (type, id) => join(src, 'knowledge', type, `${id}.md`)
const FW = (id) => K('frameworks', id)
const TP = (id) => K('templates', id)
const GD = (id) => K('guides', id)
const allDocs = [
  ...['addie', 'sam', 'blooms-taxonomy', 'kirkpatrick', 'instruction-models', 'idc-frameworks', 'learning-theory'].map(FW),
  ...['needs-analysis', 'design-document', 'design-artifacts', 'training-plan', 'project-plan', 'evaluation-plan'].map(TP),
  ...['about-idc', 'careers', 'ai-in-instructional-design', 'accessibility-and-assessment', 'working-with-smes-and-stakeholders'].map(GD),
]
const skillRefs = {
  chatid: allDocs,
  'needs-analysis': [TP('needs-analysis')],
  'learning-objectives': [FW('blooms-taxonomy')],
  'design-document': [TP('design-document'), TP('design-artifacts'), FW('addie'), FW('sam'), FW('instruction-models'), FW('idc-frameworks')],
  'project-plan': [TP('project-plan'), TP('training-plan'), GD('working-with-smes-and-stakeholders')],
  'evaluation-plan': [TP('evaluation-plan'), FW('kirkpatrick')],
}

// --- Assemble ---
const dist = join(root, 'dist')
const out = join(dist, manifest.name)
rmSync(out, { recursive: true, force: true })
mkdirSync(out, { recursive: true })
for (const p of ['.codex-plugin', '.mcp.json', 'assets', 'skills']) cpSync(join(src, p), join(out, p), { recursive: true })

for (const [skill, files] of Object.entries(skillRefs)) {
  const refDir = join(out, 'skills', skill, 'references')
  mkdirSync(refDir, { recursive: true })
  for (const f of files) {
    if (!existsSync(f)) throw new Error(`Missing knowledge file ${f}`)
    const body = readFileSync(f, 'utf8').replace(/^---\n[\s\S]*?\n---\n/, '')
    writeFileSync(join(refDir, f.split('/').pop()), body)
  }
}

const zip = join(dist, `${manifest.name}-${manifest.version}.zip`)
rmSync(zip, { force: true })
execFileSync('zip', ['-rq', zip, '.'], { cwd: out })
console.log(`Packaged ${zip}`)
