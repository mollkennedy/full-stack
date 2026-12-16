import 'dotenv/config';
import { prisma } from '../lib/prisma';

const connectionString = process.env.DATABASE_URL;

if (!connectionString) 
{
    throw new Error('DATABASE_URL is missing');
}


async function main() {
    await prisma.booking.deleteMany();
    await prisma.user.deleteMany();
    await prisma.resource.deleteMany();
    await prisma.building.deleteMany();

    await prisma.resource.createMany({
        data: [
            {
            slug: 'study-room-1',
            name: 'Study Room 1',
            type: 'room',
            capacity: 6,
            },

        {
            slug: 'computer-lab-1',
            name: 'Computer Lab 1',
            type: 'room',
            capacity: 24,
        },

        {
            slug: 'laptop-1',
            name: 'Student Laptop 1',
            type: 'equipment',
            capacity: 1,
        },

        {
            slug: 'sports-hall-1',
            name: 'Sports Hall 1',
            type: 'sport',
            capacity: 30,
        },
    ]
      })

      const studyRoom = await prisma.resource.findUniqueOrThrow({
        where:
        {
            slug: 'study-room-1'
        }

      });

    await prisma.user.create({
        data: 
        {
            name: 'mollie',
            email: 'mollie@mollie.com',
            bookings: {
                create: {
                       resourceId: studyRoom.id,
                       startsAt: new Date('2026-10-22T10:00:00Z'),
                       endsAt: new Date('2026-10-22T11:00:00Z'),
                }
            }
        }
    })

    await prisma.user.create({
        data:
        {
            name: 'brad',
            email: 'brad@brad.com',
        }
    })

    await prisma.building.createMany({
        data:[
        {
        name: 'High Tech Digital Centre',
        code: 'HTDC',
        capacity: 100,
        },
        
        {
            name:'Main Building',
            code: 'SDCM',
            capacity: 300,
        }

    ]
    })

// Generate upcoming dates relative to today
const at = (days: number, hourUtc: number) => {
    const d = new Date()
    d.setUTCDate(d.getUTCDate() + days)
    d.setUTCHours(hourUtc, 0, 0, 0)
    return d
}

const mollie = await prisma.user.findUniqueOrThrow({
    where: { email: 'mollie@mollie.com' }
})

const computerLab = await prisma.resource.findUniqueOrThrow({
    where: { slug: 'computer-lab-1' }
})

await prisma.booking.createMany({
    data: [
        {
            userId: mollie.id,
            resourceId: studyRoom.id,
            startsAt: at(1, 9),
            endsAt: at(1, 10)
        },
        {
            userId: mollie.id,
            resourceId: computerLab.id,
            startsAt: at(2, 13),
            endsAt: at(2, 15)
        },
        {
            userId: mollie.id,
            resourceId: studyRoom.id,
            startsAt: at(8, 14),
            endsAt: at(8, 16)
        }
    ]
})

}

main().finally(() => prisma.$disconnect())