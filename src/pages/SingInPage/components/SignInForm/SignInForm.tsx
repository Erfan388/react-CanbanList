import type {ReactNode} from "react";

import styles from './SignInForm.module.css';

import z from "zod"
import TextInput from "@/components/TextInput/TextInput.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {SignInSchema} from "@/schema/sign-in-schema.ts";
import Button from "@/components/Button/Button.tsx";
import type {ResponseDto} from "@/dto/response.dto.ts";
import {toast} from "react-toastify";

type Values = z.infer<typeof SignInSchema>;

export default function SignInForm(): ReactNode {

    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: zodResolver(SignInSchema)
    });

    const handleFormSubmit = async (values: Values) => {
        try {
            const API = await fetch("https://api.canban.ir/auth/sign-in", {
                method: "POST",
                "headers": {
                    'content-type': 'application/json'
                },
                body: JSON.stringify(values),
                credentials: "include"
            });

            const data = await API.json() as ResponseDto;

            if ("error" in data) {
                toast.error(data.message);
                return;
            }

            toast.success(data.message);
        } catch (error) {
            console.log(error)

            toast.error("error")
        }
    }

    return (
        <form className={styles['sign-in-form']} onSubmit={handleSubmit(handleFormSubmit)}>
            <TextInput {...register('username')} label="username" type="text" error={errors.username?.message}/>
            <TextInput {...register('password')} label="Password" type="password" error={errors.password?.message}/>
            <Button color="primary">Submit</Button>
        </form>
    )
}