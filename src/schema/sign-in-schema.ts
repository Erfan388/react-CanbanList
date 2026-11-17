import {z} from 'zod';
import {UsernameSchema} from "./username-schema.ts";
import {PasswordSchema} from "@/schema/password-schema.ts";


export const SignInSchema = z.object({
    username: UsernameSchema,
    password: PasswordSchema
});