import {type ReactNode, useEffect} from "react";
import styles from "./SettingsPage.module.css";

import {getUserApi} from "@/api/user/get-user-api.ts";
import Loading from "@/components/Loading/Loading.tsx";
import {toast} from "react-toastify";
import IdentitySettingsForm from "@/pages/SettingsPage/components/IdentitySettingsForm/IdentitySettingsForm.tsx";
import ChangePasswordForm from "@/pages/SettingsPage/components/ChangePasswordForm/ChangePasswordForm.tsx";
import PictureSettingsForm from "@/pages/SettingsPage/components/PictureSettingsForm/PictureSettingsForm.tsx";
import {useUserStore} from "@/stores/user-store.ts";

export default function SettingsPage(): ReactNode {

    const {response, isLoading, loadUser, setUserResponse} = useUserStore();

    useEffect(() => {
        void loadUser();
    }, [loadUser]);

    if (response === null || isLoading) return <Loading children={"Loading..."}/>;

    if ("error" in response) {
        toast.error(response.message, {toastId: "get-user-api-error"});

        return <div>{response.message}</div>
    }

    const reloadResponse = async (): Promise<void> => {
        const UpdateResponse = await getUserApi();
        if ('error' in UpdateResponse) {
            toast.error(UpdateResponse.message);
        } else {
            setUserResponse(UpdateResponse)
        }
    }

    return (
        <div className={styles["setting-page"]}>
            <section>
                <h2>User Settings</h2>
                <PictureSettingsForm savedPicture={response.result.picture} username={response.result.username} onSubmit={reloadResponse}/>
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
