export type KnowledgeType = 'framework' | 'template' | 'guide'

export interface KnowledgeDoc {
  id: string
  title: string
  type: string
  summary: string
  body: string
}
