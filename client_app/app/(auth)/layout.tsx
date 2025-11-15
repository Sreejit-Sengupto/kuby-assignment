import { AuroraBackground } from '@/components/ui/aurora-background'
import { ReactNode } from 'react'
import { Pacifico } from 'next/font/google'
import { cn } from '@/lib/utils'
import Link from 'next/link'
import { auth } from '@clerk/nextjs/server'
import { redirect } from 'next/navigation'

const pacifico = Pacifico({
    variable: "--font-pacifico",
    subsets: ["latin"],
    weight: ["400"]
})

const AuthLayout = async ({ children }: { children: ReactNode }) => {
    const { isAuthenticated } = await auth();
    if (isAuthenticated) {
        redirect("/dashboard");
    }
    return (
        <AuroraBackground className='w-full h-dvh p-5'>
            <div className='w-full flex justify-start items-center z-10'>
                <Link href={"/"} className={cn('text-3xl text-primary', pacifico.className)}>Tandem</Link>
            </div>
            <div className='w-full flex-1 flex flex-col justify-center items-center z-10'>{children}</div>
        </AuroraBackground>
    )
}

export default AuthLayout