import {z} from 'zod';

export const UsernameSchema = z
    .string("Username must be string. ").
trim().nonempty("username can't be empty").
trim();

export const StrictUsernameSchema = UsernameSchema
    .min(3 , "username must be at least 3 characters long")