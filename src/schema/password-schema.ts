import {z} from 'zod';

export const PasswordSchema = z
    .string("Password must be string. ").nonempty("password can't be empty");
