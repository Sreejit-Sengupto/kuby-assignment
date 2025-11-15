import { useQuery } from "@tanstack/react-query"
import { queryKeys } from "../keys"
import { getAllBookings } from "../api/bookings"
import { useAuth } from "@clerk/nextjs"

export const useGetBookings = () => {
    const { getToken } = useAuth()
    const getAll = () => useQuery({
        queryKey: queryKeys.bookings.all,
        queryFn: async () => {
            const token = await getToken()
            return getAllBookings(token)
        }
    })
    return { getAll }
}