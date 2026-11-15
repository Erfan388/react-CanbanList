import {z} from 'zod';

export const UsernameSchema = z
    .string("Username must be string. ").
trim().nonempty("username can't be empty").
trim();