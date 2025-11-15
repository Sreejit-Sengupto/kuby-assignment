import axiosInstance from "@/lib/axiosInstance";

export const createNewSlot = async ({ description, endTime, startTime, rate, token }: { description: string, startTime: string, endTime: string, rate: number, token: string | null }) => {
    try {
        const newSlot = await axiosInstance.request({
            method: "POST",
            url: "/slots",
            data: {
                description,
                startTime,
                endTime,
                rate
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return newSlot.data
    } catch (error) {
        throw error;
    }
}

export const getAllSlots = async (token: string | null) => {
    try {
        const response = await axiosInstance.request({
            method: "GET",
            url: "/slots",
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return response.data
    } catch (error) {
        throw error
    }
}

export const bookSlot = async ({ slotId, token }: { slotId: string, token: string | null }) => {
    try {
        const response = await axiosInstance.request({
            method: "POST",
            url: "/bookings",
            data: {
                slotId
            },
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        return response.data
    } catch (error) {
        throw error
    }
}