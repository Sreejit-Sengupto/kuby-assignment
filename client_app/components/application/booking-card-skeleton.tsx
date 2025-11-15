import { Card, CardHeader, CardContent, CardFooter } from "@/components/ui/card";
import { Skeleton } from "@/components/ui/skeleton";

export function BookingCardSkeleton() {
    return (
        <Card className="size-96 hover:shadow-lg transition-shadow duration-300 border-border/50">
            <CardHeader className="pb-3">
                <div className="flex items-start justify-between">
                    <div className="space-y-2 flex-1">
                        <div className="flex items-center gap-2">
                            <Skeleton className="h-5 w-5 rounded-full" />
                            <Skeleton className="h-5 w-36" />
                        </div>
                        <Skeleton className="h-4 w-48" />
                    </div>

                    <Skeleton className="h-6 w-16 rounded-md" />
                </div>
            </CardHeader>

            <CardContent className="space-y-3">
                <div className="grid grid-cols-1 gap-3">
                    <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4 rounded-full" />
                        <Skeleton className="h-4 w-20" />
                    </div>

                    <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4 rounded-full" />
                        <Skeleton className="h-4 w-24" />
                    </div>

                    <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4 rounded-full" />
                        <Skeleton className="h-4 w-40" />
                    </div>

                    <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4 rounded-full" />
                        <div className="flex flex-col gap-1">
                            <Skeleton className="h-4 w-40" />
                            <Skeleton className="h-3 w-32" />
                        </div>
                    </div>

                    <div className="flex items-center gap-2">
                        <Skeleton className="h-4 w-4 rounded-full" />
                        <Skeleton className="h-4 w-36" />
                    </div>
                </div>
            </CardContent>

            <CardFooter className="pt-3 border-t border-border/50 flex justify-between">
                <Skeleton className="h-3 w-28" />
            </CardFooter>
        </Card>
    );
}
