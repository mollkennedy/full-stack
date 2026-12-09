import 'server-only'
import { cache } from 'react'
import { prisma } from '@/lib/prisma'
import type { ResourceType } from '@/app/generated/prisma/client'

// All page queries live here: pages render, this file reads
export async function getResources(type?: ResourceType) {
  return prisma.resource.findMany({
    where: type ? { type } : {},
    orderBy: { name: 'asc' },
  })
}


// cache(): one query per request, however many callers
export const getResource = cache(async (slug: string) => {
  return prisma.resource.findUnique({ where: { slug } })
})

