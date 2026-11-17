import {z} from 'zod';

export const PasswordSchema = z
    .string("Password must be string. ").nonempty("password can't be empty");

export const StrictPasswordSchema = PasswordSchema
    .min(8, "password must be at least 8 characters long")
    .regex(/[a-z]/, "password must contain at least one lowercase letter")
    .regex(/[A-Z]/, "password must contain at least one Uppercase letter");
