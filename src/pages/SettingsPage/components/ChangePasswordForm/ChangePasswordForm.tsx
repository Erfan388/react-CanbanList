import type {ReactNode} from "react";

import styles from './ChangePasswordForm.module.css';
import {z} from "zod";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {toast} from "react-toastify";
import TextInput from "@/components/TextInput/TextInput.tsx";
import Button from "@/components/Button/Button.tsx";
import {updateUserApi} from "@/api/user/update-user-api.ts";
import  {ChangePasswordSchema} from "@/schema/change-password-schema.ts";

type Values = z.infer<typeof ChangePasswordSchema>;

type Props = {
    onSubmit?: () => Promise<void>;
}

export default function ChangePasswordForm({onSubmit}: Props): ReactNode {

    const {register, handleSubmit, formState: {errors}} = useForm({
        resolver: zodResolver(ChangePasswordSchema)
    });

    const handleFormSubmit = async (values: Values) => {

        const data = await updateUserApi(values)

        if ("error" in data) {
            toast.error(data.message)
            return;
        }

        toast.success(data.message);
        await onSubmit?.()
    }

    return (
        <form className={styles['change-password-form']} onSubmit={handleSubmit(handleFormSubmit)}>
            <div className={styles.inputs}>
                <TextInput {...register('password')} label="New password" autoComplete='new-password' type="password"
                           error={errors.password?.message}/>
                <TextInput {...register('confirmPassword')} label="Confirm NEW Password" type="password"
                           error={errors.confirmPassword?.message}/>
            </div>
            <Button color="primary" className={styles.btn}>change Password</Button>
        </form>
    )
}