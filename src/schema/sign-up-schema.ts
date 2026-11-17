import {z} from 'zod';
import {StrictUsernameSchema} from "./username-schema.ts";
import { StrictPasswordSchema} from "@/schema/password-schema.ts";


export const SignUpSchema = z.object({
    username: StrictUsernameSchema,
    password: StrictPasswordSchema
});