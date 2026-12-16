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
// Cache the query to avoid duplicate database requests
export const getResource = cache(async (slug: string) => {
  return prisma.resource.findUnique({
    where: { slug },
    include: {
      bookings: {
        where: {
          endsAt: { gt: new Date() },
        },
        orderBy: {
          startsAt: 'asc',
        },
        select: {
          id: true,
          startsAt: true,
          endsAt: true,
        },
      },
    },
  })
})

// Only retrieve current and future bookings, without exposing user details
export async function getUpcomingBookings() {
  return prisma.booking.findMany({
    where: {
      endsAt: { gt: new Date() },
    },
    orderBy: {
      startsAt: 'asc',
    },
    select: {
      id: true,
      startsAt: true,
      endsAt: true,
      resource: {
        select: {
          name: true,
          slug: true,
        },
      },
    },
  })
}

