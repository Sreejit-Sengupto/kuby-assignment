import { getAuth } from "@clerk/express";
import { Request, Response } from "express";
import prisma from "../../lib/prisma.client";

export const createBooking = async (req: Request, res: Response) => {
    try {
        const { userId: clientId } = getAuth(req)
        if (!clientId) {
            res.json({ message: "You need to login first", data: [] }).status(403)
            res.redirect("http://localhost:3000/login")
            return;
        }

        const { slotId } = req.body

        const slot = await prisma.slots.findUnique({
            where: {
                id: slotId
            }
        })

        if (!slot) {
            return res.json({ message: "Slot not found", data: [] }).status(404)
        }
        if (slot.providerId === clientId) {
            return res.json({ message: "You cannot book yourself", data: [] }).status(404)
        }

        const msDiff = slot.endTime.getTime() - slot.startTime.getTime();
        const hours = msDiff / (1000 * 60 * 60); // convert ms → hours

        const totalCost = hours * slot.rate.toNumber();

        const slotExisting = await prisma.bookings.findFirst({
            where: {
                slotId
            }
        })
        if (slotExisting) {
            return res.json({ message: "You've already booked this slot", data: [] }).status(404)
        }


        const booking = await prisma.bookings.create({
            data: {
                providerId: slot.providerId,
                clientId,
                slotId,
                totalCost
            }
        })

        await prisma.slots.update({
            where: {
                id: slotId
            },
            data: {
                status: "BOOKED"
            }
        })

        return res.json({ message: "Booking created", data: booking }).status(200)
    } catch (error) {
        return res.json({ message: "Something went wrong", data: [] }).status(500)
    }
}

export const getBookings = async (req: Request, res: Response) => {
    try {
        const { userId } = getAuth(req)
        console.log("User Id:", userId);

        if (!userId) {
            res.json({ message: "You need to login first", data: [] }).status(403)
            res.redirect("http://localhost:3000/login")
            return;
        }

        const bookings = await prisma.bookings.findMany({
            where: {
                OR: [
                    {
                        providerId: userId
                    },
                    {
                        clientId: userId
                    }
                ]
            },
            include: {
                slot: {
                    select: {
                        description: true,
                        endTime: true,
                        id: true,
                        providerId: true,
                        startTime: true,
                        rate: true,
                        status: true
                    }
                }
            }
        })
        return res.json({ message: "Bookings fetched", data: bookings }).status(200)
    } catch (error) {
        return res.json({ message: "Something went wrong", data: [] }).status(500)
    }
}
