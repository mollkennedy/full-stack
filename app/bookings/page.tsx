import Link from 'next/link'
import { getUpcomingBookings } from '@/lib/data'
import { formatSlot } from '@/lib/format'
import { connection } from 'next/server'

export default async function BookingsPage() {
    // Bookings change throughout the day, so render on each request
    await connection()

    const bookings = await getUpcomingBookings()

    return (
        <main>
            <h1>Bookings</h1>
            {bookings.length === 0 ? (
                <p>No Upcoming Bookings</p>
            ) : (

            <table>
                <caption>Upcoming bookings</caption>
                <thead>
                    <tr>
                        <th scope="col">Resource</th>
                        <th scope="col">Time</th>
                    </tr>
                </thead>

                <tbody>
                    {bookings.map((booking) => (
                        <tr key={booking.id}>
                            <td>
                                <Link href={`/resources/${booking.resource.slug}`}>
                                    {booking.resource.name}
                                </Link>
                            </td>
                            <td>
                                <time dateTime={booking.startsAt.toISOString()}>
                                    {formatSlot(booking.startsAt, booking.endsAt)}
                                </time>
                            </td>
                        </tr>
                    ))}
                </tbody>
            </table>
            )}
        </main>
    )
}