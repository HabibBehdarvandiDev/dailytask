"use client";

import { Button } from "@/components/ui/button";
import {
    Form,
    FormControl,
    FormField,
    FormItem,
    FormMessage,
} from "@/components/ui/form";
import { Input } from "@/components/ui/input";
import { Separator } from "@/components/ui/separator";
import { LoginFormSchema as formSchema } from "@/schemas/auth/login/index";
import { zodResolver } from "@hookform/resolvers/zod";
import { AtSignIcon, EyeIcon, EyeOffIcon, FingerprintIcon } from "lucide-react";
import Image from "next/image";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { useForm } from "react-hook-form";
import { signIn } from "next-auth/react";
import * as z from "zod";
import OAuthSignInButtons from "../oauth-signin-buttons";
const LoginForm = () => {
    const router = useRouter();
    const [showPassword, setShowPassword] = useState(false);
    const [serverError, setServerError] = useState<string | null>(null);

    const form = useForm<z.infer<typeof formSchema>>({
        resolver: zodResolver(formSchema),
        defaultValues: {
            email: "",
            password: "",
        },
    });

    const isSubmitting = form.formState.isSubmitting;

    const onSubmit = async (data: z.infer<typeof formSchema>) => {
        setServerError(null);

        try {
            // ✅ NextAuth signIn with "credentials"
            const res = await signIn("credentials", {
                email: data.email,
                password: data.password,
                redirect: false, // we'll handle redirect manually
            });

            if (res?.error) {
                setServerError("ایمیل یا رمز عبور اشتباه است!");
                return;
            }

            if (res?.ok) {
                router.push("/dashboard/overview");
                router.refresh();
            }
        } catch (error) {
            console.error(error);
            setServerError("مشکلی پیش آمد، دوباره تلاش کنید!");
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
                                <FormMessage className="text-xs" />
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
                                        <FingerprintIcon className="absolute right-3 top-1/2 -translate-y-1/2 h-5 w-5 text-muted-foreground" />
                                        <Input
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
                                <FormMessage className="text-xs" />
                            </FormItem>
                        )}
                    />

                    {/* Server Error */}
                    {serverError && (
                        <p className="text-red-500 text-sm font-medium">
                            {serverError}
                        </p>
                    )}

                    {/* Submit Button */}
                    <Button
                        type="submit"
                        className="w-full px-3 py-6"
                        disabled={isSubmitting}
                    >
                        {isSubmitting ? "درحال ورود..." : "ورود"}
                    </Button>
                </form>
            </Form>
            <div className="flex flex-col gap-4 my-3">
                <div className="flex w-full items-center gap-4">
                    <Separator className="flex-1 fade-separator" />
                    <p className="text-sm text-gray-500">یا</p>
                    <Separator className="flex-1 fade-separator" />
                </div>

                <OAuthSignInButtons />
            </div>
        </div>
    );
};

export default LoginForm;
