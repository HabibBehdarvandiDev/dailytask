import { z } from "zod";

export const LoginFormSchema = z.object({
    email: z
        .email({ message: "لطفاً یک ایمیل معتبر وارد کنید." })
        .trim()
        .min(1, { message: "ایمیل نمی‌تواند خالی باشد." }),
    password: z
        .string()
        .min(8, { message: "رمز عبور باید حداقل ۸ کاراکتر باشد." })
        .max(100, {
            message: "رمز عبور نمی‌تواند بیش از ۱۰۰ کاراکتر باشد.",
        })
        .trim(),
});
