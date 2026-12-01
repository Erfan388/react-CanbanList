import {type ReactNode, useEffect, useState} from "react";


import {Navigate, Outlet} from "react-router";
import type {ResponseDto} from "@/dto/response.dto.ts";
import type {safeUser} from "@/entities/sign-in-entities.ts";
import {VerifyApi} from "@/api/auth/verify-api.ts";
import {toast} from "react-toastify";
import Loading from "@/components/Loading/Loading.tsx";

export default function GuestOnlyGuard(): ReactNode {
    const [response, setResponse] = useState<ResponseDto<safeUser> | null>(null)

    useEffect(() => {
        VerifyApi().then((response) => {
            setResponse(response)
        })
    }, [])

    if (response === null) return <Loading children={"Loading..."}/>;

    console.log(window.location.href);
    if ("error" in response) {
        if (response.error === "Unauthorized") {
            toast.error("You should log in first.", {toastId: "verify-api-error-2"});
            return <Outlet/>
        }

        toast.error(response.message, {toastId: "verify-api-error"});
        return <div>{response.message}</div>
    }


    return (
        <>
            <Loading children={"Loading..."}/>
            <Navigate to="/" replace/>
        </>
    )
}