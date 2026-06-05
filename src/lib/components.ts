import { backgroundsRegistry } from "@/content/registry/backgrounds"
import { textRegistry } from "@/content/registry/text"
import { buttonsRegistry } from "@/content/registry/buttons"
import { cardsRegistry } from "@/content/registry/cards"
import { formsRegistry } from "@/content/registry/forms"
import { formsP2Registry } from "@/content/registry/forms-p2"
import { scrollRegistry } from "@/content/registry/scroll"
import { gsapRegistry } from "@/content/registry/gsap"
import { effectsRegistry } from "@/content/registry/effects"
import { uiDisplayRegistry } from "@/content/registry/ui-p1"
import { uiNavigationRegistry } from "@/content/registry/ui-p2"
import { uiOverlaysRegistry } from "@/content/registry/ui-p3"
import { navigationRegistry } from "@/content/registry/navigation"
import { feedbackRegistry } from "@/content/registry/feedback"
import { dataRegistry } from "@/content/registry/data"
import type { CategoryMeta, ComponentMeta } from "@/types/component"

export const registry: CategoryMeta[] = [
  {
    slug: "backgrounds",
    name: "Backgrounds",
    description: "Animated background effects for hero sections and page wrappers.",
    components: backgroundsRegistry,
  },
  {
    slug: "text",
    name: "Text",
    description: "Typography animations and text effects.",
    components: textRegistry,
  },
  {
    slug: "buttons",
    name: "Buttons",
    description: "Interactive buttons with physics and micro-interactions.",
    components: buttonsRegistry,
  },
  {
    slug: "cards",
    name: "Cards",
    description: "Interactive cards with hover effects and 3D physics.",
    components: cardsRegistry,
  },
  {
    slug: "forms",
    name: "Forms",
    description: "Animated form elements with smooth state transitions.",
    components: [...formsRegistry, ...formsP2Registry],
  },
  {
    slug: "ui",
    name: "UI",
    description: "Core interface components — badges, modals, drawers, tabs, and more.",
    components: [...uiDisplayRegistry, ...uiNavigationRegistry, ...uiOverlaysRegistry],
  },
  {
    slug: "navigation",
    name: "Navigation",
    description: "Navigation patterns with animated indicators and smooth transitions.",
    components: navigationRegistry,
  },
  {
    slug: "feedback",
    name: "Feedback",
    description: "Loading states, empty states, and success/error feedback animations.",
    components: feedbackRegistry,
  },
  {
    slug: "data",
    name: "Data Display",
    description: "Tables, timelines, stat cards, and code snippets for displaying information.",
    components: dataRegistry,
  },
  {
    slug: "scroll",
    name: "Scroll",
    description: "Scroll-driven animations and parallax effects.",
    components: scrollRegistry,
  },
  {
    slug: "gsap",
    name: "GSAP",
    description: "Complex animations powered by GSAP and ScrollTrigger.",
    components: gsapRegistry,
  },
  {
    slug: "effects",
    name: "Effects",
    description: "Cursors, particles, ripples, and ambient interactions.",
    components: effectsRegistry,
  },
]

export function getCategoryBySlug(slug: string): CategoryMeta | undefined {
  return registry.find((cat) => cat.slug === slug)
}

export function getComponentBySlug(
  categorySlug: string,
  componentSlug: string
): ComponentMeta | undefined {
  const category = getCategoryBySlug(categorySlug)
  return category?.components.find((c) => c.slug === componentSlug)
}
