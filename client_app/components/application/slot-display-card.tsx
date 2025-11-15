"use client"

import { useEffect, useState, useMemo } from 'react'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '../ui/card'
import { Calendar, Clock, DollarSign, Loader2, User } from 'lucide-react'
import { getUserName } from '@/app/_actions/clerk'
import { Badge } from "@/components/ui/badge"
import { Button } from '../ui/button'
import { useBookSlot } from '@/lib/tanstack/hooks/slot'
import {
    Dialog,
    DialogContent,
    DialogDescription,
    DialogFooter,
    DialogHeader,
    DialogTitle,
    DialogTrigger,
} from "@/components/ui/dialog"

import CardSkeleton from './card-skeleton';

interface Slot {
    startTime: string;
    endTime: string;
    rate: number;
    description: string;
    status: string;
    createdAt: string;
    providerId: string;
    id: string;
}

const SlotDisplayCard = ({ slot, hideBooking }: { slot: Slot, hideBooking?: boolean }) => {
    const [userName, setUserName] = useState<string | null>(null);
    const bookSlotMutation = useBookSlot();
    const [locale, setLocale] = useState('en-US');


    useEffect(() => {
        setLocale(navigator.language);
        const fetchUserName = async () => {
            if (!slot) return;
            const name = await getUserName(slot.providerId);
            setUserName(name);
        };
        fetchUserName();
    }, [slot]);

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleString(locale, {
            dateStyle: 'medium',
            timeStyle: 'short',
        });
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'available':
                return 'bg-primary/10 text-primary border-primary/20';
            case 'booked':
                return 'bg-destructive/10 text-destructive border-destructive/20';
            default:
                return 'bg-muted text-muted-foreground border-border';
        }
    };

    const calculateDurationAndPrice = useMemo(() => {
        if (!slot) return { durationHours: 0, price: 0 };
        const start = new Date(slot.startTime);
        const end = new Date(slot.endTime);
        const durationMs = end.getTime() - start.getTime();
        const durationHours = durationMs / (1000 * 60 * 60);
        const price = durationHours * slot.rate;
        return { durationHours, price };
    }, [slot]);

    const handleBookSlot = async () => {
        try {
            if (!slot) return;
            const res = await bookSlotMutation.mutateAsync({ slotId: slot.id });
            alert(res.message);
        } catch (error) {
            if (error instanceof Error) {
                alert(error.message);
            }
            console.error(error);
        }
    }

    if (!userName) {
        return <CardSkeleton />;
    }

    return (
        <Card className="hover:shadow-lg transition-shadow duration-300 border shadow-[4.0px_8.0px_8.0px_rgba(0,0,0,0.38)]">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                        <CardTitle className="text-xl flex items-center gap-2">
                            <User className="h-5 w-5 text-primary" />
                            {userName}
                        </CardTitle>
                        <CardDescription className="text-muted-foreground">
                            {slot.description}
                        </CardDescription>
                    </div>
                    <Badge className={getStatusColor(slot.status)} variant={'outline'}>
                        {slot.status}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="space-y-3">
                <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <span className="text-foreground font-medium">
                            ${slot.rate}/hr
                        </span>
                    </div>

                    <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <div className="flex flex-col">
                            <span className="text-foreground">
                                {formatDateTime(slot.startTime)}
                            </span>
                            <span className="text-muted-foreground text-xs">
                                to {formatDateTime(slot.endTime)}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>
                            Created {formatDateTime(slot.createdAt)}
                        </span>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="pt-3 border-t border-border/50 flex justify-between">
                <span className="text-xs text-muted-foreground font-mono">
                    ID: {slot.id}
                </span>
                {!hideBooking && <Dialog>
                    <DialogTrigger asChild>
                        <Button disabled={bookSlotMutation.isPending}>
                            Book Slot
                        </Button>
                    </DialogTrigger>
                    <DialogContent className="sm:max-w-[425px]">
                        <DialogHeader>
                            <DialogTitle>Confirm Booking</DialogTitle>
                            <DialogDescription>
                                Review the details before confirming your booking.
                            </DialogDescription>
                        </DialogHeader>
                        <div className="grid gap-4 py-4">
                            <div className="grid grid-cols-4 items-center gap-4">
                                <p className="text-sm font-medium col-span-1">Provider:</p>
                                <p className="text-sm col-span-3">{userName}</p>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <p className="text-sm font-medium col-span-1">Description:</p>
                                <p className="text-sm col-span-3">{slot.description}</p>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <p className="text-sm font-medium col-span-1">Rate:</p>
                                <p className="text-sm col-span-3">${slot.rate}/hr</p>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <p className="text-sm font-medium col-span-1">Start Time:</p>
                                <p className="text-sm col-span-3">{formatDateTime(slot.startTime)}</p>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <p className="text-sm font-medium col-span-1">End Time:</p>
                                <p className="text-sm col-span-3">{formatDateTime(slot.endTime)}</p>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <p className="text-sm font-medium col-span-1">Duration:</p>
                                <p className="text-sm col-span-3">{calculateDurationAndPrice.durationHours.toFixed(2)} hours</p>
                            </div>
                            <div className="grid grid-cols-4 items-center gap-4">
                                <p className="text-sm font-medium col-span-1">Total Price:</p>
                                <p className="text-sm col-span-3">${calculateDurationAndPrice.price.toFixed(2)}</p>
                            </div>
                        </div>
                        <DialogFooter>
                            <Button
                                type="submit"
                                onClick={handleBookSlot}
                                disabled={bookSlotMutation.isPending}
                            >
                                {bookSlotMutation.isPending ? <Loader2 className="animate-spin" /> : "Confirm Booking"}
                            </Button>
                        </DialogFooter>
                    </DialogContent>
                </Dialog>}
            </CardFooter>
        </Card>
    )
}

export default SlotDisplayCard