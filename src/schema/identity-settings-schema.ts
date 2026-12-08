import {z} from 'zod';
import {EmailSchema} from "@/schema/email-schema.ts";
import {StrictUsernameSchema} from "@/schema/username-schema.ts";


export const IdentitySettingsSchema = z.object({
    username: StrictUsernameSchema,
    email: EmailSchema.or(z.literal(""))
});