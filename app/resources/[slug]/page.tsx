import type { Metadata } from 'next'
import { notFound } from 'next/navigation'

import { getResource } from '@/lib/data'
export async function generateMetadata(
  props: PageProps<'/resources/[slug]'>,
): Promise<Metadata> {
  const { slug } = await props.params
  const resource = await getResource(slug)
  return { title: resource?.name ?? 'Not found' }
}

export default async function ResourcePage(

props: PageProps<'/resources/[slug]'>

) {

const { slug } = await props.params // 'g12'​

const resource = await getResource(slug)

if (!resource) {
    notFound()
}// → not-found.tsx​


return(
    <article className="space-y-4">
        <h1 className="text-3xl font-bold">{resource.name}</h1>
        <p>{resource.type} · up to {resource.capacity} people</p>

    </article>
) 

}