import { z } from "zod";

export const RegisterFormSchema = z
    .object({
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
        confirmPassword: z
            .string()
            .min(8, { message: "تأیید رمز عبور باید حداقل ۸ کاراکتر باشد." })
            .max(100, {
                message: "تأیید رمز عبور نمی‌تواند بیش از ۱۰۰ کاراکتر باشد.",
            })
            .trim(),
    })
    .refine((data) => data.password === data.confirmPassword, {
        message: "رمزهای عبور با هم مطابقت ندارند.",
        path: ["confirmPassword"],
    });
