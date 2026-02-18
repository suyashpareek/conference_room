import { PrismaClient } from "generated/prisma/client";

const prisma = new PrismaClient()

async function main() {
    await prisma.conferenceRoom.createMany({
        data: [
            {location: "Metropolis", capacity: 12},
            {location: "Pyramid Axis", capacity: 15},
            {location: "VJ Indiworks", capacity: 20},
        ]
    })
    console.log("Seed conference rooms");
}

main()
    .catch((e) => {
        console.error(e)
        process.exit(1)
    })
    .finally(async () => {
        await prisma.$disconnect()
    })
