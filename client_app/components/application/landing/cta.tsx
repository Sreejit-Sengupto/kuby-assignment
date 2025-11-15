import { Button } from "@/components/ui/button";
import { ArrowRight } from "lucide-react";

const CTA = () => {
    return (
        <section className="py-20 px-4 bg-linear-to-br from-primary/10 via-background to-background">
            <div className="container mx-auto">
                <div className="max-w-4xl mx-auto text-center space-y-8">
                    <h2 className="text-4xl md:text-5xl font-bold text-foreground">
                        Ready to Transform Your Scheduling?
                    </h2>
                    <p className="text-xl text-muted-foreground">
                        Join thousands of professionals already using BookFlow to manage their availability and grow their revenue.
                    </p>

                    <div className="flex flex-col sm:flex-row gap-4 justify-center pt-4">
                        <Button size="lg" className="text-base group">
                            Get Started Free
                            <ArrowRight className="ml-2 h-5 w-5 group-hover:translate-x-1 transition-transform" />
                        </Button>
                        <Button size="lg" variant="outline" className="text-base">
                            View Demo
                        </Button>
                    </div>

                    <div className="grid grid-cols-3 gap-8 pt-12 max-w-2xl mx-auto">
                        <div className="space-y-1">
                            <div className="text-3xl font-bold text-primary">99.9%</div>
                            <div className="text-sm text-muted-foreground">Uptime</div>
                        </div>
                        <div className="space-y-1">
                            <div className="text-3xl font-bold text-primary">50k+</div>
                            <div className="text-sm text-muted-foreground">Bookings</div>
                        </div>
                        <div className="space-y-1">
                            <div className="text-3xl font-bold text-primary">24/7</div>
                            <div className="text-sm text-muted-foreground">Support</div>
                        </div>
                    </div>
                </div>
            </div>
        </section>
    );
};

export default CTA;