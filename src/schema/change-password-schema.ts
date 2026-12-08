import {z} from 'zod';
import {StrictPasswordSchema} from "@/schema/password-schema.ts";


export const ChangePasswordSchema = z.object({
    password: StrictPasswordSchema,
    confirmPassword: z.string(),
}).refine((values) => values.confirmPassword === values.password, {
    message: "passwords do not match!",
    path: ["confirmPassword"],
});