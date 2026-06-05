import { notFound } from "next/navigation"
import type { Metadata } from "next"
import { getComponentBySlug, getCategoryBySlug, registry } from "@/lib/components"
import { ComponentPage } from "@/components/docs/ComponentPage"

interface PageProps {
  params: {
    category: string
    slug: string
  }
}

export function generateStaticParams() {
  const params: { category: string; slug: string }[] = []
  for (const category of registry) {
    for (const component of category.components) {
      params.push({ category: category.slug, slug: component.slug })
    }
  }
  return params
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const meta = getComponentBySlug(params.category, params.slug)
  if (!meta) return {}
  const category = getCategoryBySlug(params.category)
  return {
    title: meta.name + " | " + (category?.name ?? params.category),
    description: meta.description,
  }
}

export default function ComponentPageRoute({ params }: PageProps) {
  const meta = getComponentBySlug(params.category, params.slug)
  if (!meta) notFound()
  return <ComponentPage meta={meta} />
}
