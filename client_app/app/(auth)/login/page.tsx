"use client"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { Label } from '@/components/ui/label'
import { Separator } from '@/components/ui/separator'
import { useSignIn } from '@clerk/nextjs'
import { Eye, EyeClosed, Loader2 } from 'lucide-react'
import Link from 'next/link'
import { FormEvent, useState } from 'react'
import { FaGoogle } from 'react-icons/fa6'

const Login = () => {
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [loading, setLoading] = useState(false)

    const { isLoaded, setActive, signIn } = useSignIn()
    if (!isLoaded) {
        return <Loader2 className='animate-spin' />
    }

    const toggleShowPassword = (e: FormEvent) => {
        e.preventDefault();
        setShowPassword((prev) => !prev);
    };

    const handleSignIn = async () => {
        if (!email || !password) {
            alert("All field are required")
            return;
        }
        try {
            setLoading(true)
            const result = await signIn.create({
                identifier: email,
                password
            })
            if (result.status === 'complete') {
                await setActive({ session: result.createdSessionId })
            }
        } catch (error) {
            if (error instanceof Error) {
                alert(error.message);
            }
            console.error(error);
        } finally {
            setLoading(false)
        }
    }

    return (
        <Card className='size-96 h-auto shadow-[4.0px_8.0px_8.0px_rgba(0,0,0,0.38)]'>
            <CardHeader>
                <CardTitle>Welcome Back</CardTitle>
                <CardDescription>Sign in to continue browsing</CardDescription>
            </CardHeader>
            <CardContent>
                <section className='w-full flex flex-col justify-center items-center gap-3'>
                    <div className='w-full flex flex-col items-start justify-center gap-3'>
                        <Label>Email</Label>
                        <Input placeholder='Enter you email' value={email} onChange={e => setEmail(e.target.value)} />
                    </div>
                    <div className='w-full flex flex-col items-start justify-center gap-3 relative'>
                        <Label>Password</Label>
                        <Input placeholder='Enter you password' type={showPassword ? "text" : "password"} value={password} onChange={e => setPassword(e.target.value)} />
                        <button
                            onClick={toggleShowPassword}
                            className="absolute right-2 top-[55%] "
                        >
                            {showPassword ? (
                                <Eye
                                    className="cursor-pointer"
                                    color="gray"
                                    size={20}
                                />
                            ) : (
                                <EyeClosed
                                    className="cursor-pointer"
                                    color="gray"
                                    size={20}
                                />
                            )}
                        </button>
                    </div>
                </section>
            </CardContent>
            <CardFooter className='w-full flex flex-col justify-center items-center gap-2'>
                <div className='w-full flex flex-col items-start justify-center gap-2'>
                    <Button className='w-full' onClick={handleSignIn}>{loading ? <Loader2 className='animate-spin' /> : "Sign in"}</Button>
                </div>

                <div className='w-[40%] flex justify-center items-center gap-2'>
                    <Separator />
                    <p className='text-neutral-500'>OR</p>
                    <Separator />
                </div>

                <div className='w-full'>
                    <Button className='w-full flex justify-center items-center' variant={"outline"}>
                        <FaGoogle />
                        <p className='text-neutral-900'>Login with Google</p>
                    </Button>
                </div>

                <div className='w-full flex justify-center items-center gap-1 mt-2'>
                    <p className='text-neutral-900'>Don't have an account?</p>
                    <Link href={"/register"} className='text-blue-500 hover:underline'>Signup</Link>
                </div>
            </CardFooter>
        </Card>
    )
}

export default Login