import RegisterForm from "@/components/forms/auth/register/register-form";
import { LogInIcon } from "lucide-react";
import Link from "next/link";

const RegisterPage = () => {
    return (
        <div className="min-w-screen min-h-svh flex justify-center items-center bg-background">
            {/* Right PANEL */}
            <div className="w-full h-full xl:w-3/4 p-6 gap-4 flex flex-col items-center justify-center bg-card">
                <h1 className="text-2xl sm:text-4xl font-bold ">
                    حساب جدید برای شروع تازه
                </h1>
                <p className="text-muted-foreground max-w-lg text-pretty text-sm sm:text-base">
                    یه بازی بزرگ به اسم زندگی، و اینجا نقطه‌ی ورودته.
                </p>

                <div className="flex w-full flex-col items-center gap-6">
                    <RegisterForm />
                </div>

                <Link
                    href={"/auth/login"}
                    className="flex text-muted-foreground text-xs mt-5"
                >
                    اکانت دارید؟
                    <LogInIcon className="mx-1" size={18} />
                    وارد شوید
                </Link>
            </div>

            {/* Left PANEL (Form Section) */}
            <div className="hidden xl:flex xl:flex-col xl:w-1/4 h-full bg-[#151515] text-white p-8 justify-center relative">
                picture
            </div>
        </div>
    );
};

export default RegisterPage;
