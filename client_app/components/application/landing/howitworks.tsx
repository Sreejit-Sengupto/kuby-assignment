import { Card, CardContent } from "@/components/ui/card";
import { UserPlus, Calendar, CheckCircle } from "lucide-react";

const steps = [
    {
        icon: UserPlus,
        title: "Sign Up & Set Your Rate",
        description: "Create your account as a Provider and define your hourly rate. Your rate will be used to calculate booking costs automatically.",
        role: "For Providers"
    },
    {
        icon: Calendar,
        title: "Publish Your Availability",
        description: "Define your available time slots with start and end times. All slots appear on the homepage for clients to browse.",
        role: "For Providers"
    },
    {
        icon: CheckCircle,
        title: "Get Booked & Paid",
        description: "Clients select your slots, see the total cost upfront, and confirm booking. You're instantly notified when slots are booked.",
        role: "For Providers"
    }
];

const HowItWorks = () => {
    return (
        <section id="how-it-works" className="py-20 px-4">
            <div className="container mx-auto">
                <div className="text-center max-w-3xl mx-auto mb-16">
                    <h2 className="text-4xl font-bold text-foreground mb-4">
                        How It Works
                    </h2>
                    <p className="text-lg text-muted-foreground">
                        Get started in minutes. Simple for providers, seamless for clients.
                    </p>
                </div>

                <div className="grid md:grid-cols-3 gap-8 max-w-5xl mx-auto">
                    {steps.map((step, index) => (
                        <div key={step.title} className="relative">
                            {index < steps.length - 1 && (
                                <div className="hidden md:block absolute top-12 left-1/2 w-full h-0.5 bg-border"></div>
                            )}
                            <Card className="relative border-border bg-card">
                                <CardContent className="pt-6 text-center">
                                    <div className="h-16 w-16 rounded-full bg-primary text-primary-foreground flex items-center justify-center mx-auto mb-4 text-2xl font-bold">
                                        {index + 1}
                                    </div>
                                    <div className="h-12 w-12 rounded-lg bg-primary/10 flex items-center justify-center mx-auto mb-4">
                                        <step.icon className="h-6 w-6 text-primary" />
                                    </div>
                                    <div className="inline-block px-3 py-1 rounded-full bg-secondary text-secondary-foreground text-xs font-medium mb-3">
                                        {step.role}
                                    </div>
                                    <h3 className="text-xl font-semibold text-foreground mb-2">
                                        {step.title}
                                    </h3>
                                    <p className="text-muted-foreground">
                                        {step.description}
                                    </p>
                                </CardContent>
                            </Card>
                        </div>
                    ))}
                </div>

                <div className="mt-16 text-center">
                    <div className="inline-block p-6 rounded-xl bg-primary/5 border border-primary/20">
                        <h3 className="text-xl font-semibold text-foreground mb-2">For Clients</h3>
                        <p className="text-muted-foreground max-w-md">
                            Browse available slots on the homepage, see transparent pricing, and book instantly. The total cost is calculated based on the provider's hourly rate and slot duration.
                        </p>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default HowItWorks;