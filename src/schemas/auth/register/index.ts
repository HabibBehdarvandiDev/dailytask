import { z } from "zod";

export const RegisterFormSchema = z
    .object({
        first_name: z
            .string()
            .min(1, { message: "نام نمی‌تواند خالی باشد." })
            .max(50, { message: "نام نمی‌تواند بیش از ۵۰ کاراکتر باشد." })
            .trim(),
        last_name: z
            .string()
            .min(1, { message: "نام خانوادگی نمی‌تواند خالی باشد." })
            .max(50, {
                message: "نام خانوادگی نمی‌تواند بیش از ۵۰ کاراکتر باشد.",
            })
            .trim(),
        email: z
            .string()
            .min(1, { message: "ایمیل نمی‌تواند خالی باشد." })
            .email({ message: "لطفاً یک ایمیل معتبر وارد کنید." })
            .trim(),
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
        path: ["confirmPassword"], // This ensures the error shows under confirmPassword field
    });
