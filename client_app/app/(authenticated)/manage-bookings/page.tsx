"use client"
import { Button } from '@/components/ui/button'
import { Dialog, DialogClose, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle, DialogTrigger } from '@/components/ui/dialog'
import { Input } from '@/components/ui/input'
import { useGetBookings } from '@/lib/tanstack/hooks/booking'
import { useUser } from '@clerk/nextjs'
import { Label } from '@radix-ui/react-label'
import { Calendar as CalendarIcon, Clock, DollarSign, Loader2, User2Icon } from 'lucide-react'
import React, { useMemo, useState } from 'react'
import { Popover, PopoverContent, PopoverTrigger } from '@/components/ui/popover'
import { Calendar } from '@/components/ui/calendar'
import { format } from 'date-fns'
import { cn } from '@/lib/utils'
import { useCreateSlot, useGetSlots } from '@/lib/tanstack/hooks/slot'
import BookingCard from '@/components/application/booking-card'
import SlotDisplayCard from '@/components/application/slot-display-card'

import CardSkeleton from '@/components/application/card-skeleton'
import { BookingCardSkeleton } from '@/components/application/booking-card-skeleton'

const ManageBookings = () => {
    const { getAll: getAllBookings } = useGetBookings()
    const { data: bookings, isLoading: bookingsLoading } = getAllBookings()
    const createSlotMutation = useCreateSlot()
    const { getAll: getAllSlots } = useGetSlots()
    const { data: allSlots, isLoading: slotsLoading } = getAllSlots()

    const { isLoaded, user } = useUser();
    const name = useMemo(() => user?.emailAddresses[0].emailAddress.slice(0, user.emailAddresses[0].emailAddress.indexOf("@")), [isLoaded, user])

    const [description, setDescription] = useState("")
    const [rate, setRate] = useState("")
    const [date, setDate] = useState<Date | undefined>(undefined)
    const [startTime, setStartTime] = useState<string>("")
    const [endTime, setEndTime] = useState<string>("")
    const [timeError, setTimeError] = useState<string | null>(null)

    const userSlots = useMemo(() => {
        if (!allSlots || !user) return []
        return allSlots.data.filter((slot: any) => slot.providerId === user.id)
    }, [allSlots, user])

    const userBookings = useMemo(() => {
        if (!bookings || !user) return []
        return bookings.data.filter((booking: any) => booking.clientId === user.id)
    }, [bookings, user])

    React.useEffect(() => {
        if (startTime && endTime) {
            const start = new Date(`1970-01-01T${startTime}`);
            const end = new Date(`1970-01-01T${endTime}`);
            if (end <= start) {
                setTimeError("End time must be after start time");
            } else {
                setTimeError(null);
            }
        }
    }, [startTime, endTime]);

    const handleCreateSlot = async () => {
        try {
            if (!date || !startTime || !endTime || !description || !rate) {
                throw new Error("All fields are required")
            }

            const [startHours, startMinutes] = startTime.split(':').map(Number);
            const startDateTime = new Date(date);
            startDateTime.setHours(startHours, startMinutes, 0, 0);

            const [endHours, endMinutes] = endTime.split(':').map(Number);
            const endDateTime = new Date(date);
            endDateTime.setHours(endHours, endMinutes, 0, 0);

            const slotData = {
                description,
                rate: Number(rate),
                startTime: startDateTime.toISOString(),
                endTime: endDateTime.toISOString(),
            }

            console.log(slotData);

            const res = await createSlotMutation.mutateAsync({
                description: slotData.description,
                endTime: slotData.endTime,
                rate: slotData.rate,
                startTime: slotData.startTime
            })

            alert(res.message)
        } catch (error) {
            if (error instanceof Error) {
                alert(error.message)
            }
            console.log(error);
        }
    }

    return (
        <section className='flex flex-col justify-center gap-3'>
            <div className='w-full flex justify-between items-center mb-10'>
                <h3 className="text-3xl font-semibold tracking-tight flex justify-start items-center gap-1.5">
                    <span>Welcome</span>
                    <span className='text-primary'>{name},</span>
                </h3>
                <Dialog>
                    <form>
                        <DialogTrigger asChild>
                            <Button variant="default">Create Slot</Button>
                        </DialogTrigger>
                        <DialogContent className="sm:max-w-[425px]">
                            <DialogHeader>
                                <DialogTitle>Create New Slot</DialogTitle>
                                <DialogDescription>
                                    Create a new slot for clients to book
                                </DialogDescription>
                            </DialogHeader>
                            <div className="grid gap-4">
                                <div className="grid gap-3">
                                    <Label htmlFor="description">Description</Label>
                                    <Input
                                        id="description"
                                        name="description"
                                        value={description}
                                        onChange={(e) => setDescription(e.target.value)}
                                    />
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="startTime">Start Time</Label>
                                    <Input
                                        id="startTime"
                                        name="startTime"
                                        type="time"
                                        value={startTime}
                                        onChange={(e) => setStartTime(e.target.value)}
                                    />
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="endTime">End Time</Label>
                                    <Input
                                        id="endTime"
                                        name="endTime"
                                        type="time"
                                        value={endTime}
                                        onChange={(e) => setEndTime(e.target.value)}
                                    />
                                    {timeError && <p className="text-red-500 text-sm">{timeError}</p>}
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="date">Date</Label>
                                    <Popover>
                                        <PopoverTrigger asChild>
                                            <Button
                                                variant={"outline"}
                                                className={cn(
                                                    "w-60 justify-start text-left font-normal",
                                                    !date && "text-muted-foreground"
                                                )}
                                            >
                                                <CalendarIcon className="mr-2 h-4 w-4" />
                                                {date ? format(date, "PPP") : <span>Pick a date</span>}
                                            </Button>
                                        </PopoverTrigger>
                                        <PopoverContent className="w-auto p-0" align="start">
                                            <Calendar
                                                mode="single"
                                                selected={date}
                                                onSelect={setDate}
                                                disabled={{ before: new Date() }}
                                                initialFocus
                                            />
                                        </PopoverContent>
                                    </Popover>
                                </div>
                                <div className="grid gap-3">
                                    <Label htmlFor="rate">Rate</Label>
                                    <div className="relative flex items-center">
                                        <span className="absolute left-3 text-muted-foreground">$</span>
                                        <Input
                                            id="rate"
                                            name="rate"
                                            type="number"
                                            value={rate}
                                            onChange={(e) => setRate(e.target.value)}
                                            className="pl-7 pr-10"
                                        />
                                        <span className="absolute right-3 text-muted-foreground text-sm">/hr</span>
                                    </div>
                                </div>
                            </div>
                            <DialogFooter>
                                <DialogClose asChild>
                                    <Button variant="outline">Cancel</Button>
                                </DialogClose>
                                <Button type="submit" disabled={!!timeError || createSlotMutation.isPending} onClick={handleCreateSlot}>{createSlotMutation.isPending ? <Loader2 className='animate-spin' /> : "Create Slot"}</Button>
                            </DialogFooter>
                        </DialogContent>
                    </form>
                </Dialog>
            </div>

            <div className='flex flex-col justify-center items-start gap-2 mb-10'>
                <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight flex justify-start items-center gap-1.5">
                    Upcoming Bookings
                </h3>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {bookingsLoading ? (
                        Array.from({ length: 3 }).map((_, i) => <BookingCardSkeleton key={i} />)
                    ) : (
                        userBookings.length > 0 ? (
                            userBookings.map((booking: any) => (
                                <BookingCard key={booking.id} booking={booking} />
                            ))
                        ) : (
                            <p>No upcoming bookings.</p>
                        )
                    )}
                </div>
            </div>

            <div className='w-full flex flex-col justify-center gap-2 '>
                <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight flex justify-start items-center gap-1.5">
                    Your Created Slots
                </h3>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {slotsLoading ? (
                        Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
                    ) : (
                        userSlots.length > 0 ? (
                            userSlots.map((slot: any) => (
                                <SlotDisplayCard key={slot.id} slot={slot} hideBooking />
                            ))
                        ) : (
                            <p>No slots created yet.</p>
                        )
                    )}
                </div>
            </div>
        </section>
    )
}
export default ManageBookings;