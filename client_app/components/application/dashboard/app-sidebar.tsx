"use client";
import { ReactNode, useState } from "react";
import {
    Sidebar,
    SidebarBody,
    SidebarButton,
    SidebarLink,
} from "@/components/ui/sidebar";
import { Pacifico } from "next/font/google";
import {
    IconCalendarWeekFilled,
    IconDashboard,
    IconLogout,
} from "@tabler/icons-react";
import { Loader2 } from "lucide-react";
import { motion } from "motion/react";
import { cn } from "@/lib/utils";
import { useClerk, useUser } from "@clerk/nextjs";
import Image from "next/image";

const pacifico = Pacifico({
    variable: "--font-pacifico",
    subsets: ["latin"],
    weight: ["400"]
})


const links = [
    {
        label: "Dashboard",
        href: "/dashboard",
        icon: (
            <IconDashboard className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
        ),
    },
    {
        label: "Manage Slots",
        href: "/manage-bookings",
        icon: (
            <IconCalendarWeekFilled className="h-5 w-5 shrink-0 text-neutral-700 dark:text-neutral-200" />
        ),
    },
];

const AppSidebar = ({ children }: { children: ReactNode }) => {
    const [open, setOpen] = useState(false);
    const [logoutLoader, setLogoutLoader] = useState<boolean>(false);
    const { isLoaded, user } = useUser();
    const { signOut } = useClerk();

    return (
        <div
            className={cn(
                "mx-auto flex w-full flex-1 flex-col overflow-hidden bg-primary-foreground md:flex-row dark:bg-primary-foreground",
                "h-dvh", // for your use case, use `h-screen` instead of `h-[60vh]`
            )}
        >
            <Sidebar open={open} setOpen={setOpen}>
                <SidebarBody className="justify-between gap-10">
                    <div className="flex flex-1 flex-col overflow-x-hidden overflow-y-auto">
                        {open ? <Logo /> : <LogoIcon />}
                        <div className="mt-8 flex flex-col gap-2">
                            {links.map((link, idx) => (
                                <SidebarLink key={idx} link={link} />
                            ))}
                        </div>
                    </div>
                    <div>
                        {isLoaded ? (
                            <SidebarLink
                                link={{
                                    label: `${user?.emailAddresses[0].emailAddress.slice(0, user.emailAddresses[0].emailAddress.indexOf("@"))}`,
                                    href: "#",
                                    icon: (
                                        <Image
                                            src={user?.imageUrl ?? ""}
                                            className="h-7 w-7 shrink-0 rounded-full"
                                            width={50}
                                            height={50}
                                            alt="Avatar"
                                        />
                                    ),
                                }}
                            />
                        ) : (
                            <Loader2 className="animate-spin" />
                        )}
                        <SidebarButton
                            link={{
                                label: "Logout",
                                href: "#",
                                icon: (
                                    <IconLogout
                                        color="white"
                                        className="h-6 w-6 shrink-0 rounded-full ml-1 mt-1"
                                        width={50}
                                        height={50}
                                    />
                                ),
                            }}
                            onClickHandler={async () => {
                                setLogoutLoader(true);
                                await signOut({ redirectUrl: "/login" });
                                // showSuccess("You've been logged out");
                                alert("You've been logged out")
                            }}
                            loading={logoutLoader}
                        />
                        {/* <IconLogout
                            color='white'
                            className="h-6 w-6 shrink-0 rounded-full ml-1 mt-1 cursor-pointer"
                            width={50}
                            height={50}
                        /> */}
                    </div>
                </SidebarBody>
            </Sidebar>
            <div className="w-full bg-white rounded-tl-2xl p-5 overflow-y-auto">
                {children}
            </div>
        </div>
    );
};

export const Logo = () => {
    return (
        <a href="#" className="flex items-center gap-x-2">

            <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`${pacifico.className} scroll-m-20 text-center text-xl font-extrabold tracking-tight text-balance h-6 text-primary`}
            >
                Tandem
            </motion.span>
        </a>
    );
};
export const LogoIcon = () => {
    return (
        <p className={`${pacifico.className}`}>
            <motion.span
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className={`${pacifico.className} scroll-m-20 text-center text-xl font-extrabold tracking-tight text-balance h-6 text-primary`}
            >
                T
            </motion.span>
        </p>
    );
};

export default AppSidebar;
