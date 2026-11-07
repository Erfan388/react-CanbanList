import {z} from 'zod';

export const TitleSchema = z
    .string("Title must be string. ").
trim().nonempty("title can't be empty").
min(3, "at least 3 characters").
trim();