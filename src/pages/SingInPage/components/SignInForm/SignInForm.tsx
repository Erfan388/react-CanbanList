import type {ReactNode} from "react";

import styles from './SignInForm.module.css';

import z from "zod"
import TextInput from "@/components/TextInput/TextInput.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {SignInSchema} from "@/schema/sign-in-schema.ts";
import Button from "@/components/Button/Button.tsx";
import {toast} from "react-toastify";
import {useNavigate} from "react-router";
import {signInApi} from "@/api/auth/sign-in-api.ts";


type Values = z.infer<typeof SignInSchema>;

export default function SignInForm(): ReactNode {

    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: zodResolver(SignInSchema)
    });

    const navigate = useNavigate();

    const handleFormSubmit = async (values: Values) => {

        const data = await signInApi(values)

        if ("error" in data) {
            toast.error(data.message)
            return;
        }

        navigate("/")
        toast.success(data.message);
    }

    return (
        <form className={styles['sign-in-form']} onSubmit={handleSubmit(handleFormSubmit)}>
            <TextInput {...register('username')} label="username" type="text" error={errors.username?.message}/>
            <TextInput {...register('password')} label="Password" type="password" error={errors.password?.message}/>
            <Button color="primary" className={styles.btn}>Sign In</Button>
        </form>
    )
}