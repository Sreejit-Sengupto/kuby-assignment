"use client"
import { useGetBookings } from '@/lib/tanstack/hooks/booking'
import { useGetSlots } from '@/lib/tanstack/hooks/slot'
import { useUser } from '@clerk/nextjs'
import React, { useMemo } from 'react'
import SlotDisplayCard from '@/components/application/slot-display-card'
import BookingCard from '@/components/application/booking-card';

import CardSkeleton from '@/components/application/card-skeleton';
import { BookingCardSkeleton } from '@/components/application/booking-card-skeleton'

const Dashboard = () => {
    const { getAll } = useGetBookings()
    const { data: bookings, isLoading: bookingsLoading } = getAll()
    console.log(bookings);


    const { getAll: getAllSlots } = useGetSlots()
    const { data: allSlots, isLoading: slotsLoading } = getAllSlots()

    const { isLoaded, user } = useUser();
    const name = useMemo(() => user?.emailAddresses[0].emailAddress.slice(0, user.emailAddresses[0].emailAddress.indexOf("@")), [isLoaded, user])
    const filteredSlots = useMemo(() => {
        if (!allSlots || !user) return []
        return allSlots.data
    }, [allSlots, user])

    return (
        <section className='flex flex-col justify-center items-start gap-3'>
            <div>
                <h3 className="scroll-m-20 text-3xl font-semibold tracking-tight flex justify-start items-center gap-1.5 mb-10">
                    <span>Welcome</span>
                    <span className='text-primary'>{name},</span>
                </h3>
            </div>

            <div className='flex flex-col justify-center items-start gap-2 mb-10'>
                <h3 className="scroll-m-20 text-2xl font-semibold tracking-tight flex justify-start items-center gap-1.5">
                    Upcoming Bookings
                </h3>
                <div className='grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {bookingsLoading ? (
                        Array.from({ length: 3 }).map((_, i) => <BookingCardSkeleton key={i} />)
                    ) : (
                        bookings && bookings.data.length > 0 ? (
                            bookings.data.map((booking: any) => (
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
                    Browse Slots
                </h3>
                <div className='w-full grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4'>
                    {slotsLoading ? (
                        Array.from({ length: 3 }).map((_, i) => <CardSkeleton key={i} />)
                    ) : (
                        filteredSlots.length > 0 ? (
                            filteredSlots.map((slot: any) => (
                                <SlotDisplayCard key={slot.id} slot={slot} />
                            ))
                        ) : (
                            <p>No slots available.</p>
                        )
                    )}
                </div>
            </div>
        </section>
    )
}

export default Dashboard