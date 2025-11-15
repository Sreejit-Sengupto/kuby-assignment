"use client"
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { User2Icon, Calendar, Clock, DollarSign } from 'lucide-react'
import { useState, useEffect } from 'react'
import { getUserName } from '@/app/_actions/clerk'
import { Badge } from "@/components/ui/badge"
import { BookingCardSkeleton } from './booking-card-skeleton'

interface Booking {
    id: string;
    clientId: string;
    totalCost: number;
    createdAt: string;
    slot: {
        providerId: string;
        description: string;
        status: string;
        rate: number;
        startTime: string;
        endTime: string;
    };
}

const BookingCard = ({ booking }: { booking: Booking }) => {
    const [providerName, setProviderName] = useState<string | null>(null);
    const [clientName, setClientName] = useState<string | null>(null);
    const [locale, setLocale] = useState('en-US');

    useEffect(() => {
        setLocale(navigator.language);
        const fetchNames = async () => {
            if (!booking) return;
            const [pName, cName] = await Promise.all([
                getUserName(booking.slot.providerId),
                getUserName(booking.clientId)
            ]);
            setProviderName(pName);
            setClientName(cName);
        };
        fetchNames();
    }, [booking]);

    if (!providerName || !clientName) {
        return <BookingCardSkeleton />;
    }

    const formatDateTime = (dateString: string) => {
        return new Date(dateString).toLocaleString(locale, {
            dateStyle: 'medium',
            timeStyle: 'short',
        });
    };

    const getStatusColor = (status: string) => {
        switch (status.toLowerCase()) {
            case 'available': // Assuming slot status can be "available"
            case 'confirmed':
                return 'bg-primary/10 text-primary border-primary/20';
            case 'booked': // Assuming slot status can be "booked"
            case 'cancelled':
                return 'bg-destructive/10 text-destructive border-destructive/20';
            default:
                return 'bg-muted text-muted-foreground border-border';
        }
    };

    return (
        <Card className="hover:shadow-lg transition-shadow duration-300 border shadow-[4.0px_8.0px_8.0px_rgba(0,0,0,0.38)]">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="space-y-1 flex-1">
                        <CardTitle className="text-xl flex items-center gap-2">
                            <User2Icon className="h-5 w-5 text-primary" />
                            {providerName}
                        </CardTitle>
                        <CardDescription className="text-muted-foreground">
                            {booking.slot.description}
                        </CardDescription>
                    </div>
                    <Badge className={getStatusColor(booking.slot.status)} variant={'outline'}>
                        {booking.slot.status}
                    </Badge>
                </div>
            </CardHeader>

            <CardContent className="space-y-3">
                <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="h-4 w-4 text-primary" />
                        <span className="text-foreground font-medium">
                            ${booking.slot.rate}/hr
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <DollarSign className="h-4 w-4 text-green-500" />
                        <span className="text-foreground font-medium">
                            Total: ${booking.totalCost}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <User2Icon className="h-4 w-4 text-muted-foreground" />
                        <span className="text-foreground">
                            Booked by: {clientName}
                        </span>
                    </div>
                    <div className="flex items-center gap-2 text-sm">
                        <Clock className="h-4 w-4 text-muted-foreground" />
                        <div className="flex flex-col">
                            <span className="text-foreground">
                                {formatDateTime(booking.slot.startTime)}
                            </span>
                            <span className="text-muted-foreground text-xs">
                                to {formatDateTime(booking.slot.endTime)}
                            </span>
                        </div>
                    </div>

                    <div className="flex items-center gap-2 text-sm text-muted-foreground">
                        <Calendar className="h-4 w-4" />
                        <span>
                            Booked on {formatDateTime(booking.createdAt)}
                        </span>
                    </div>
                </div>
            </CardContent>

            <CardFooter className="pt-3 border-t border-border/50 flex justify-between">
                <span className="text-xs text-muted-foreground font-mono">
                    ID: {booking.id}
                </span>
            </CardFooter>
        </Card>
    )
}

export default BookingCard;
