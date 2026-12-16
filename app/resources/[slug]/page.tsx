import { formatSlot } from '@/lib/format'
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
    const { slug } = await props.params
    const resource = await getResource(slug)

    if (!resource) {
        notFound()
    }

    return (
        <article className="space-y-4">
            <h1 className="text-3xl font-bold">{resource.name}</h1>
            <p>{resource.type} · up to {resource.capacity} people</p>

            <h2 className="text-xl font-bold">Upcoming bookings</h2>

            {resource.bookings.length === 0 ? (
                <p>No upcoming bookings — it's free.</p>
            ) : (
                <ul>
                    {resource.bookings.map((booking) => (
                        <li key={booking.id}>
                            <time dateTime={booking.startsAt.toISOString()}>
                                {formatSlot(booking.startsAt, booking.endsAt)}
                            </time>
                        </li>
                    ))}
                </ul>
            )}
        </article>
    )
}