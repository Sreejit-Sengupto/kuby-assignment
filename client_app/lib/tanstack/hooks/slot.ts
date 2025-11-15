import { useAuth } from "@clerk/nextjs"
import { useMutation, useQueryClient, useQuery } from "@tanstack/react-query"
import { createNewSlot, getAllSlots, bookSlot } from "../api/slots"
import { queryKeys } from "../keys"

export const useCreateSlot = () => {
    const queryClient = useQueryClient()
    const { getToken } = useAuth()
    const createSlot = useMutation({
        mutationFn: async ({ description, endTime, rate, startTime }: { description: string, startTime: string, endTime: string, rate: number }) => {
            const token = await getToken()
            return createNewSlot({ description, startTime, endTime, rate, token })
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: queryKeys.slots.all
            })
        }
    })
    return createSlot
}

export const useGetSlots = () => {
    const { getToken } = useAuth()
    const getAll = () => useQuery({
        queryKey: queryKeys.slots.all,
        queryFn: async () => {
            const token = await getToken()
            return getAllSlots(token)
        }
    })
    return { getAll }
}

export const useBookSlot = () => {
    const queryClient = useQueryClient()
    const { getToken } = useAuth()
    const bookSlotMutation = useMutation({
        mutationFn: async ({ slotId }: { slotId: string }) => {
            const token = await getToken()
            return bookSlot({ slotId, token })
        },
        onSuccess: async () => {
            await queryClient.invalidateQueries({
                queryKey: queryKeys.slots.all
            })
            await queryClient.invalidateQueries({
                queryKey: queryKeys.bookings.all
            })
        }
    })
    return bookSlotMutation
}