import { getAuth, clerkClient } from "@clerk/express";
import { Request, Response } from "express";
import prisma from "../../lib/prisma.client";

export const createSlot = async (req: Request, res: Response) => {
    try {
        const { userId } = getAuth(req)
        if (!userId) {
            res.json({ message: "You need to login first", data: [] }).status(403)
            res.redirect("http://localhost:3000/login")
            return;
        }

        const { unsafeMetadata } = await clerkClient.users.getUser(userId)
        if (!unsafeMetadata || unsafeMetadata.role !== "provider") {
            return res.json({ message: "You are not allowed to perform this operation", data: [] }).status(403)
        }

        const { description, startTime, endTime, rate } = req.body
        const slot = await prisma.slots.create({
            data: {
                providerId: userId,
                description,
                startTime,
                endTime,
                rate
            }
        })
        return res.json({ message: "Slot created", data: slot }).status(200)
    } catch (error) {
        return res.json({ message: "Something went wrong", data: [] }).status(500)
    }
}

export const getSlots = async (req: Request, res: Response) => {
    try {
        const slots = await prisma.slots.findMany({})
        return res.json({ message: "Slots fetched", data: slots }).status(200)
    } catch (error) {
        return res.json({ message: "Something went wrong", data: [] }).status(500)
    }
}