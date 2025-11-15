import { Calendar } from "lucide-react";
import { Button } from "@/components/ui/button";
import Link from "next/link";

const Navbar = () => {
    return (
        <nav className="fixed top-0 left-0 right-0 z-50 bg-background/80 backdrop-blur-md border-b border-border">
            <div className="container mx-auto px-4 h-16 flex items-center justify-between">
                <div className="flex items-center gap-2">
                    <Calendar className="h-6 w-6 text-primary" />
                    <span className="text-xl font-semibold text-foreground">BookFlow</span>
                </div>

                <div className="hidden md:flex items-center gap-6">
                    <a href="#features" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        Features
                    </a>
                    <a href="#how-it-works" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        How It Works
                    </a>
                    <a href="#pricing" className="text-sm text-muted-foreground hover:text-foreground transition-colors">
                        Pricing
                    </a>
                </div>

                <div className="flex items-center gap-3">
                    <Button variant="ghost" size="sm">
                        <Link href={"/login"}>
                            Sign In
                        </Link>
                    </Button>
                    <Button size="sm">
                        Get Started
                    </Button>
                </div>
            </div>
        </nav>
    );
};

export default Navbar;
