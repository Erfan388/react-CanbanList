import {type ReactNode, useEffect, useState} from "react";
import styles from "./SettingsPage.module.css";

import type {ResponseDto} from "@/dto/response.dto.ts";
import type {safeUser} from "@/entities/sign-in-entities.ts";
import {getUserApi} from "@/api/user/get-user-api.ts";
import Loading from "@/components/Loading/Loading.tsx";
import {toast} from "react-toastify";
import IdentitySettingsForm from "@/pages/SettingsPage/components/IdentitySettingsForm/IdentitySettingsForm.tsx";
import ChangePasswordForm from "@/pages/SettingsPage/components/ChangePasswordForm/ChangePasswordForm.tsx";

export default function SettingsPage(): ReactNode {

    const [response, setResponse] = useState<ResponseDto<safeUser> | null>(null)

    useEffect(() => {
        getUserApi().then((response) => {
            setResponse(response)
        })
    }, [])

    if (response === null) return <Loading children={"Loading..."}/>;

    if ("error" in response) {
        toast.error(response.message, {toastId: "get-user-api-error"});

        return <div>{response.message}</div>
    }

    const reloadResponse = async (): Promise<void> => {
        const UpdateResponse = await getUserApi();
        if ('error' in UpdateResponse) {
            toast.error(UpdateResponse.message);
        } else {
            setResponse(UpdateResponse)
        }
    }

    return (
        <div className={styles["setting-page"]}>
            <section>
                <h2>Identity Settings</h2>
                <IdentitySettingsForm
                    defaultValues={{username: response.result.username, email: response.result.email ?? ""}}
                    onSubmit={reloadResponse}/>
            </section>
            <section>
                <h2>change Password</h2>
                <ChangePasswordForm onSubmit={reloadResponse}/>
            </section>
        </div>
    );
}


