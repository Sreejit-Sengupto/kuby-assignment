import axiosInstance from "@/lib/axiosInstance"

export const getAllBookings = async (token: string | null) => {
    try {
        console.log("Getting bookings...");

        const response = await axiosInstance.request({
            method: "GET",
            url: "/bookings",
            headers: {
                Authorization: `Bearer ${token}`
            }
        })
        console.log("Response data", response.data);

        return response.data
    } catch (error) {
        throw error
    }
}