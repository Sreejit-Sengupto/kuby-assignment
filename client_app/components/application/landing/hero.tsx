import { Button } from "@/components/ui/button";
import { Calendar, Clock, DollarSign } from "lucide-react";

const Hero = () => {
    return (
        <section className="pt-32 pb-20 px-4">
            <div className="container mx-auto">
                <div className="grid lg:grid-cols-2 gap-12 items-center">
                    <div className="space-y-8">
                        <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-secondary text-secondary-foreground text-sm font-medium">
                            <Calendar className="h-4 w-4" />
                            <span>Smart Scheduling Platform</span>
                        </div>

                        <h1 className="text-5xl lg:text-6xl font-bold text-foreground leading-tight">
                            Turn Your Time Into
                            <span className="text-primary"> Revenue</span>
                        </h1>

                        <p className="text-xl text-muted-foreground leading-relaxed">
                            The modern booking platform for professionals. Publish your availability, set your rates, and get paid automatically for every meeting.
                        </p>

                        <div className="flex flex-col sm:flex-row gap-4">
                            <Button size="lg" className="text-base">
                                Start as Provider
                            </Button>
                            <Button size="lg" variant="outline" className="text-base">
                                Browse Available Slots
                            </Button>
                        </div>

                        <div className="flex items-center gap-8 pt-4">
                            <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <Clock className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-foreground">UTC</div>
                                    <div className="text-xs text-muted-foreground">Time Handling</div>
                                </div>
                            </div>

                            <div className="flex items-center gap-2">
                                <div className="h-10 w-10 rounded-full bg-primary/10 flex items-center justify-center">
                                    <DollarSign className="h-5 w-5 text-primary" />
                                </div>
                                <div>
                                    <div className="text-2xl font-bold text-foreground">Auto</div>
                                    <div className="text-xs text-muted-foreground">Cost Calculation</div>
                                </div>
                            </div>
                        </div>
                    </div>

                    <div className="relative">
                        <div className="absolute inset-0 bg-linear-to-tr from-primary/20 to-transparent rounded-2xl blur-3xl"></div>
                        <img
                            src={"/hero-banner.jpg"}
                            alt="BookFlow scheduling interface showing calendar and booking options"
                            className="relative rounded-2xl shadow-2xl w-full h-auto"
                        />
                    </div>
                </div>
            </div>
        </section>
    );
};

export default Hero