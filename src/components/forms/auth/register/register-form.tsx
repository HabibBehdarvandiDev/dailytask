"use client";

import { useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Separator } from "@/components/ui/separator";
import * as z from "zod";
import {
    AtSignIcon,
    BadgeCheckIcon,
    EyeIcon,
    EyeOffIcon,
    LockKeyholeIcon,
    User2Icon,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import { toast } from "sonner";
import axios from "axios";
import { useRouter } from "next/navigation";
import { RegisterFormSchema as formSchema } from "@/schemas/auth/register/index";
import { ShinyButton } from "@/components/magicui/shiny-button";
import Image from "next/image";
import PasswordStrength from "./password-strength";

const RegisterForm = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);
    const [passwordValid, setPasswordValid] = useState(false);
    const [passwordFocused, setPasswordFocused] = useState(false);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
            confirmPassword: "",
        },
    });

    const isSubmitting = form.formState.isSubmitting;

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        try {
            const response = await axios.post("/api/v1/auth/register", data);
            const { status, token, user, message } = response.data;

            if (status === "success") {
                // Store JWT for future API requests
                sessionStorage.setItem("authToken", token);

                // Store minimal user info
                sessionStorage.setItem(
                    "user",
                    JSON.stringify({
                        id: user.id,
                        email: user.email,
                        role: user.role,
                    })
                );

                toast.success(message || "ثبت نام با موفقیت انجام شد");
                setTimeout(() => {
                    router.push("/dashboard/overview");
                }, 3000);
            } else {
                toast.error(response.data.error_message || "خطایی رخ داد");
            }
        } catch (error: any) {
            toast.error("خطای ناشناخته، دوباره تلاش کنید");
        }
    };

    return (
        <div className="w-full max-w-lg mx-auto p-4">
            <Form {...form}>
                <form
                    onSubmit={form.handleSubmit(onSubmit)}
                    className="space-y-4"
                >
                    {/* Email */}
                    <FormField
                        control={form.control}
                        name="email"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <div className="relative w-full">
                                        <AtSignIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                        <Input
                                            placeholder="ایمیل"
                                            type="email"
                                            className=" w-full pr-10 placeholder:text-xs placeholder:md:text-base text-sm md:text-base "
                                            {...field}
                                        />
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Password */}
                    <FormField
                        control={form.control}
                        name="password"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <div className="relative">
                                        <LockKeyholeIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                        <Input
                                            onFocus={() =>
                                                setPasswordFocused(true)
                                            }
                                            placeholder="رمز ورود"
                                            type={
                                                showPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            className="pr-10 placeholder:text-xs placeholder:md:text-base text-sm md:text-base"
                                            {...field}
                                        />
                                        <Button
                                            type="button"
                                            size="icon"
                                            onClick={() =>
                                                setShowPassword(!showPassword)
                                            }
                                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-accent/85 hover:bg-accent"
                                        >
                                            {showPassword ? (
                                                <EyeOffIcon className="h-5 w-5 text-muted-foreground" />
                                            ) : (
                                                <EyeIcon className="h-5 w-5 text-muted-foreground" />
                                            )}
                                        </Button>
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    {/* Confirm Password */}
                    <FormField
                        control={form.control}
                        name="confirmPassword"
                        render={({ field }) => (
                            <FormItem>
                                <FormControl>
                                    <div className="relative">
                                        <LockKeyholeIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                        <Input
                                            placeholder="تکرار رمز ورود"
                                            type={
                                                showConfirmPassword
                                                    ? "text"
                                                    : "password"
                                            }
                                            className="pr-10 placeholder:text-xs placeholder:md:text-base text-sm md:text-base"
                                            {...field}
                                        />
                                        <Button
                                            type="button"
                                            size="icon"
                                            onClick={() =>
                                                setShowConfirmPassword(
                                                    !showConfirmPassword
                                                )
                                            }
                                            className="absolute left-2 top-1/2 -translate-y-1/2 bg-accent/85 hover:bg-accent"
                                        >
                                            {showConfirmPassword ? (
                                                <EyeOffIcon className="h-5 w-5 text-muted-foreground" />
                                            ) : (
                                                <EyeIcon className="h-5 w-5 text-muted-foreground" />
                                            )}
                                        </Button>
                                    </div>
                                </FormControl>
                                <FormMessage />
                            </FormItem>
                        )}
                    />

                    <PasswordStrength
                        password={form.watch("password")}
                        confirmPassword={form.watch("confirmPassword")}
                        onValidationChange={setPasswordValid}
                        isFocused={passwordFocused}
                    />

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        className="w-full px-3 py-6"
                        disabled={isSubmitting || !passwordValid}
                    >
                        {isSubmitting ? "درحال ثبت نام..." : "ثبت نام"}
                    </Button>

                    <div className="flex w-full items-center gap-4">
                        <Separator className="flex-1 fade-separator" />
                        <p className="text-sm text-gray-500">یا</p>
                        <Separator className="flex-1 fade-separator" />
                    </div>

                    <div className="flex max-w-lg">
                        <Button
                            className="w-full relative flex items-center justify-center bg-card rounded-full py-7"
                            variant={"outline"}
                        >
                            <Image
                                src={
                                    "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Google_Favicon_2025.svg/250px-Google_Favicon_2025.svg.png"
                                }
                                alt="google logo"
                                width={25}
                                height={25}
                                className="absolute top-1/2 right-5 -translate-y-1/2"
                            />
                            <span>با گوگل وارد شوید</span>
                        </Button>
                    </div>
                </form>
            </Form>
        </div>
    );
};

export default RegisterForm;
