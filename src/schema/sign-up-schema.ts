import {z} from 'zod';
import {UsernameSchema} from "@/schema/use-name-schema.ts";
import {PasswordSchema} from "@/schema/password-schema.ts";


export const SignUpSchema = z.object({
    username: UsernameSchema,
    password: PasswordSchema
});