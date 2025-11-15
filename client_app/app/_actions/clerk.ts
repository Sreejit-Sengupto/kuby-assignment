"use server"

import { clerkClient } from "@clerk/nextjs/server";

export const getUserName = async (userId: string) => {
    try {
        const user = (await clerkClient()).users.getUser(userId)
        const userDetails = await user;
        const name = userDetails.emailAddresses[0].emailAddress.slice(0, userDetails.emailAddresses[0].emailAddress.indexOf('@'))
        return name;
    } catch (error) {
        console.error(error);
        return null;
    }
}
