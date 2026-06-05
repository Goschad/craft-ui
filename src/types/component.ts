export type PropDefinition = {
  name: string
  type: string
  default?: string
  required: boolean
  description: string
}

export type ComponentMeta = {
  slug: string
  name: string
  category: string
  description: string
  tags: string[]
  props: PropDefinition[]
  code: string
}

export type CategoryMeta = {
  slug: string
  name: string
  description: string
  components: ComponentMeta[]
}

export const CATEGORIES = [
  "backgrounds",
  "text",
  "buttons",
  "forms",
  "scroll",
  "gsap",
  "cards",
  "effects",
] as const

export type CategorySlug = (typeof CATEGORIES)[number]
