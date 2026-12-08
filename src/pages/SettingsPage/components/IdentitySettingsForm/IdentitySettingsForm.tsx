import type {ReactNode} from "react";

import styles from './IdentitySettingsForm.module.css';
import {z} from "zod";
import  {IdentitySettingsSchema} from "@/schema/identity-settings-schema.ts";
import {useForm} from "react-hook-form";
import {zodResolver} from "@hookform/resolvers/zod";
import {toast} from "react-toastify";
import TextInput from "@/components/TextInput/TextInput.tsx";
import Button from "@/components/Button/Button.tsx";
import {updateUserApi} from "@/api/user/update-user-api.ts";

type Values = z.infer<typeof IdentitySettingsSchema>;

type Props = {
    defaultValues: Values;
    onSubmit?: () => Promise<void>;

}

export default function IdentitySettingsForm({defaultValues , onSubmit}: Props): ReactNode {

    const {register, handleSubmit, formState: {errors}} = useForm({
        defaultValues,
        resolver: zodResolver(IdentitySettingsSchema)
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
        <form className={styles['identity-settings-form']} onSubmit={handleSubmit(handleFormSubmit)}>
            <div className={styles.inputs}>
                <TextInput {...register('username')} label="username" autoComplete='username' type="text" error={errors.username?.message}/>
                <TextInput {...register('email')} label="Email" autoComplete='email' type="email" error={errors.email?.message}/>
            </div>
            <Button color="primary" className={styles.btn}>Save changes</Button>
        </form>
    )
}