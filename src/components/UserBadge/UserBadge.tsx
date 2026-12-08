import {type ReactNode, useEffect, useState} from "react";

import type {ResponseDto} from "@/dto/response.dto.ts";
import type {safeUser} from "@/entities/sign-in-entities.ts";
import Loading from "@/components/Loading/Loading.tsx";
import {toast} from "react-toastify";
import {getUserApi} from "@/api/user/get-user-api.ts";
import SideBarItem from "@/components/SideBar/components/SideBarItem/SideBarItem.tsx";
import Avater from "@/components/Avater/Avater.tsx";

export default function UserBadge(): ReactNode {

    const [response, setResponse] = useState<ResponseDto<safeUser> | null>(null)

    useEffect(() => {
        getUserApi().then((response) => {
            setResponse(response)
        })
    }, [])

    useEffect(() => {
        if (response && "error" in response) {
            toast.error(response.message, {
                toastId: "get-user-api-error"
            });
        }
    }, [response]);

    if (response === null) return <Loading children={"Loading..."}/>;

    if ("error" in response) {
        return <div>{response.message}</div>
    }


    return <SideBarItem
        ignoreActiveState
        id="user-badge"
        title={response.result.username}
        color='gray'
        icon={<Avater picture={response.result.picture} username={response.result.username}/>}
        href="/setting"
    />


}