import {type ReactNode, useEffect} from "react";

import {toast} from "react-toastify";
import {useUserStore} from "@/stores/user-store.ts";
import Loading from "@/components/Loading/Loading.tsx";
import SideBarItem from "@/components/SideBar/components/SideBarItem/SideBarItem.tsx";
import Avater from "@/components/Avater/Avater.tsx";

export default function UserBadge(): ReactNode {

    const {response, isLoading, loadUser} = useUserStore();

    useEffect(() => {
        void loadUser();
    }, [loadUser]);

    useEffect(() => {
        if (response && "error" in response) {
            toast.error(response.message, {
                toastId: "get-user-api-error"
            });
        }
    }, [response]);

    if (response === null || isLoading) return <Loading children={"Loading..."}/>;

    if ("error" in response) {
        return <div>{response.message}</div>
    }


    return <SideBarItem
        ignoreActiveState
        id="user-badge"
        title={response.result.username}
        color='gray'
        icon={<Avater picture={response.result.picture} username={response.result.username} size={24}/>}
        href="/setting"
    />


}
