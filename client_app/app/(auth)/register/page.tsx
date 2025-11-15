"use client"
import { Button } from '@/components/ui/button'
import { Card, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from '@/components/ui/card'
import { Input } from '@/components/ui/input'
import { InputOTP, InputOTPGroup, InputOTPSlot } from '@/components/ui/input-otp'
import { Label } from '@/components/ui/label'
import { Select, SelectContent, SelectGroup, SelectItem, SelectTrigger, SelectValue } from '@/components/ui/select'
import { Separator } from '@/components/ui/separator'
import { cn } from '@/lib/utils'
import { useSignUp } from '@clerk/nextjs'
import { Eye, EyeClosed, Loader2 } from 'lucide-react'
import { Pacifico } from 'next/font/google'
import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { FormEvent, useEffect, useState } from 'react'
import { FaGoogle } from 'react-icons/fa6'

const pacifico = Pacifico({
    variable: "--font-pacifico",
    subsets: ["latin"],
    weight: ["400"]
})

const Register = () => {
    const [showPassword, setShowPassword] = useState<boolean>(false);
    const [role, setRole] = useState<'provider' | 'client'>('client')
    const [email, setEmail] = useState("")
    const [password, setPassword] = useState("")
    const [verificationCode, setVerificationCode] = useState("")
    const [verificationPending, setVerificationPending] = useState(false)
    const [verifyBtnLoader, setVerifyBtnLoader] = useState(false)
    const [authLoader, setAuthLoader] = useState(false)
    const [resendCodeLoader, setResendCodeLoader] = useState(false)
    const [cooldown, setCooldown] = useState(60);

    const { isLoaded, setActive, signUp } = useSignUp();
    const router = useRouter();


    useEffect(() => {
        if (cooldown <= 0) {
            return;
        }
        const timer = setInterval(() => {
            setCooldown((prev) => prev - 1);
        }, 1000);

        return () => clearInterval(timer);
    }, [cooldown]);

    if (!isLoaded) {
        return <Loader2 className="animate-spin text-center mx-auto" />;
    }
    const toggleShowPassword = (e: FormEvent) => {
        e.preventDefault();
        setShowPassword((prev) => !prev);
    };

    const handleSignUp = async () => {
        setAuthLoader(true)
        if (!role || !email || !password) {
            alert("All fields are required")
            return;
        }
        try {
            await signUp.create({
                emailAddress: email,
                password: password,
                unsafeMetadata: { "role": role }
            });
            await signUp.prepareEmailAddressVerification({
                strategy: "email_code",
            });
            setVerificationPending(true);
        } catch (error) {
            if (error instanceof Error) {
                alert(error.message);
            }
            console.error(error);
        } finally {
            setAuthLoader(false)
        }
    }

    const handleCodeVerification = async (e: FormEvent) => {
        setVerifyBtnLoader(true)
        try {
            e.preventDefault();
            const result = await signUp.attemptEmailAddressVerification({
                code: verificationCode,
            });
            if (result.status === "complete") {
                await setActive({ session: result.createdSessionId });
            }
            router.replace("/dashboard");
        } catch (error) {
            if (error instanceof Error) {
                alert(error.message);
            }
            console.error(error);
        } finally {
            setVerifyBtnLoader(false)
        }
    };

    const handleResendVerificationCode = async () => {
        setResendCodeLoader(true)
        try {
            if (cooldown > 0) {
                return;
            }
            await signUp.prepareEmailAddressVerification({
                strategy: "email_code",
            });
            setCooldown(60);
        } catch (error) {
            if (error instanceof Error) {
                alert(error.message);
            }
            console.error(error);
        } finally {
            setResendCodeLoader(false)
        }
    };

    return (
        !verificationPending ? <Card className='size-96 h-auto shadow-[4.0px_8.0px_8.0px_rgba(0,0,0,0.38)]'>
            <CardHeader>
                <CardTitle className='flex justify-start items-center gap-1'>
                    <p className='text-lg'>We Welcome you to</p>
                    <p className={cn('text-lg text-primary', pacifico.className)}>Tandem</p>
                </CardTitle>
                <CardDescription>Sign up to monetize your time or connect with other experts</CardDescription>
            </CardHeader>
            <CardContent>
                <section className='w-full flex flex-col justify-center items-center gap-3'>
                    <div className='w-full flex flex-col items-start justify-center gap-3'>
                        <Label>Sign up as</Label>
                        <Select value={role} onValueChange={
                            (val) => {
                                if (val === "provider" || val === "client") {
                                    setRole(val)
                                }
                            }}>
                            <SelectTrigger className="w-full">
                                <SelectValue placeholder="Select you role.." />
                            </SelectTrigger>
                            <SelectContent>
                                <SelectGroup>
                                    <SelectItem value='provider'>Provider</SelectItem>
                                    <SelectItem value='client'>Client</SelectItem>
                                </SelectGroup>
                            </SelectContent>
                        </Select>
                    </div>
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
                    <Button className='w-full' onClick={handleSignUp}>{authLoader ? <Loader2 className='animate-spin' /> : "Sign up"}</Button>
                </div>

                <div className='w-[40%] flex justify-center items-center gap-2'>
                    <Separator />
                    <p className='text-neutral-500'>OR</p>
                    <Separator />
                </div>

                <div className='w-full'>
                    <Button className='w-full flex justify-center items-center' variant={"outline"}>
                        <FaGoogle />
                        <p className='text-neutral-900'>Continue with Google</p>
                    </Button>
                </div>

                <div className='w-full flex justify-center items-center gap-1 mt-2'>
                    <p className='text-neutral-900'>Don't have an account?</p>
                    <Link href={"/login"} className='text-blue-500 hover:underline'>Sign in</Link>
                </div>
            </CardFooter>
        </Card> :
            <Card className='size-96 h-auto shadow-[4.0px_8.0px_8.0px_rgba(0,0,0,0.38)]'>
                <CardHeader>
                    <CardTitle className="flex flex-col lg:flex-row text-center justify-center items-center gap-3 text-2xl text-wrap">
                        Enter verification Code
                    </CardTitle>
                    <CardDescription className="text-center">
                        Enter the code sent to {email}
                    </CardDescription>
                </CardHeader>
                <CardContent className="flex flex-col justify-center items-center gap-3">
                    <InputOTP
                        maxLength={6}
                        value={verificationCode}
                        onChange={setVerificationCode}
                    >
                        <InputOTPGroup>
                            <InputOTPSlot index={0} />
                            <InputOTPSlot index={1} />
                            <InputOTPSlot index={2} />
                            <InputOTPSlot index={3} />
                            <InputOTPSlot index={4} />
                            <InputOTPSlot index={5} />
                        </InputOTPGroup>
                    </InputOTP>
                    <Button
                        className="cursor-pointer"
                        disabled={
                            verificationCode.length < 6 || verifyBtnLoader
                        }
                        onClick={handleCodeVerification}
                    >
                        {verifyBtnLoader ? (
                            <Loader2 className="animate-spin" />
                        ) : (
                            "Verify"
                        )}
                    </Button>
                </CardContent>
                <CardFooter>
                    <Button
                        variant={"outline"}
                        className="mx-auto cursor-pointer"
                        disabled={cooldown > 0}
                        onClick={handleResendVerificationCode}
                    >
                        {cooldown > 0 ? (
                            `Resend verification code in ${cooldown}`
                        ) : resendCodeLoader ? (
                            <Loader2 className="animate-spin" />
                        ) : (
                            "Resend verification code"
                        )}
                    </Button>
                </CardFooter>
            </Card>
    )
}

export default Register