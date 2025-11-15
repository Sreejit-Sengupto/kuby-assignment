import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { CalendarClock, DollarSign, Users, Shield, Zap, Globe } from "lucide-react";

const features = [
    {
        icon: CalendarClock,
        title: "Smart Availability",
        description: "Providers publish time slots with precision. All slots visible on the homepage for instant discovery.",
        color: "text-primary"
    },
    {
        icon: DollarSign,
        title: "Dynamic Pricing",
        description: "Set your hourly rate and let the system automatically calculate costs based on slot duration.",
        color: "text-chart-2"
    },
    {
        icon: Users,
        title: "Dual Role System",
        description: "Seamlessly switch between being a Provider offering slots and a Client booking them.",
        color: "text-chart-3"
    },
    {
        icon: Shield,
        title: "Secure Transactions",
        description: "All bookings are persisted securely in PostgreSQL with complete transaction records.",
        color: "text-primary"
    },
    {
        icon: Zap,
        title: "Instant Booking",
        description: "Clients see total costs upfront. One click to confirm and the slot is immediately marked as booked.",
        color: "text-chart-4"
    },
    {
        icon: Globe,
        title: "UTC Time Handling",
        description: "All times stored and processed in UTC, eliminating timezone confusion for global users.",
        color: "text-chart-5"
    }
];

const Features = () => {
    return (
        <section id="features" className="py-20 px-4 bg-muted/30">
            <div className="container mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold text-foreground mb-4">
                        Everything You Need to Succeed
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        A complete booking solution designed for modern professionals and service providers.
                    </p>
                </div>

                <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
                    {features.map((feature) => (
                        <Card key={feature.title} className="border-border hover:shadow-lg transition-shadow">
                            <CardHeader>
                                <div className={`h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mb-4 ${feature.color}`}>
                                    <feature.icon className="h-6 w-6" />
                                </div>
                                <CardTitle className="text-foreground">{feature.title}</CardTitle>
                            </CardHeader>
                            <CardContent>
                                <CardDescription className="text-muted-foreground">
                                    {feature.description}
                                </CardDescription>
                            </CardContent>
                        </Card>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default Features;