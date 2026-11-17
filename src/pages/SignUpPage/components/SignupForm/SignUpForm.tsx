import type {ReactNode} from "react";

import styles from './SignUpForm.module.css';

import z from "zod"
import TextInput from "@/components/TextInput/TextInput.tsx";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {SignUpSchema} from "@/schema/sign-up-schema.ts";
import Button from "@/components/Button/Button.tsx";
import {toast} from "react-toastify";
import {useNavigate} from "react-router";
import {signUpApi} from "@/api/auth/sign-up-api.ts";


type Values = z.infer<typeof SignUpSchema>;

export default function SignUpForm(): ReactNode {

    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: zodResolver(SignUpSchema)
    });

    const navigate = useNavigate();

    const handleFormSubmit = async (values: Values) => {

        const data = await signUpApi(values)

        if ("error" in data) {
            toast.error(data.message)
            return;
        }

        navigate("/")
        toast.success(data.message);
    }

    return (
        <form className={styles['sign-up-form']} onSubmit={handleSubmit(handleFormSubmit)}>
            <TextInput {...register('username')} label="username" type="text" error={errors.username?.message}/>
            <TextInput {...register('password')} label="Password" type="password" error={errors.password?.message}/>
            <Button color="primary" className={styles.btn}>Sign Up</Button>
        </form>
    )
}