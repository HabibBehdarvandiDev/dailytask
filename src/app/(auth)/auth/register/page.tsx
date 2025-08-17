import RegisterForm from "@/components/forms/auth/register/register-form";
import { LogInIcon } from "lucide-react";
import Link from "next/link";
import Logo from "@/../public/Logo.svg";
import LogoType from "@/../public/LogoType.svg";
import Image from "next/image";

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
            <div className="hidden xl:flex xl:flex-col xl:justify-end xl:items-start xl:w-1/4 h-full text-white p-8 justify-center relative bg-black">
                <Link href={"/"} className="absolute top-5 left-5">
                    <Image src={Logo.src} alt="logo" width={50} height={50} />
                </Link>

                <div className="flex flex-col space-y-4">
                    <q className="text-2xl font-semibold text-pretty leading-relaxed">
                        بهترین سیستم مدیریت تسکی بود که تا حالا باهاش کار کردم.
                    </q>
                    <div className="flex flex-col space-y-1">
                        <h5 className="text-base font-semibold ">
                            احمدرضا شاهی
                        </h5>
                        <p className="text-sm text-muted-foreground">
                            طراح و دیزاینر برنامه نویسان کوچک
                        </p>
                    </div>
                </div>
            </div>
        </div>
    );
};

export default RegisterPage;
