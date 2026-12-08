import {type ReactNode, useEffect, useState} from "react";


import {Navigate, Outlet} from "react-router";
import type {ResponseDto} from "@/dto/response.dto.ts";
import type {safeUser} from "@/entities/sign-in-entities.ts";
import {VerifyApi} from "@/api/auth/verify-api.ts";
import {toast} from "react-toastify";
import Loading from "@/components/Loading/Loading.tsx";

export default function SignedInOnlyGuard(): ReactNode {
    const [response, setResponse] = useState<ResponseDto<safeUser> | null>(null)

    useEffect(() => {
        VerifyApi().then((response) => {
            setResponse(response)
        })
    }, [])

    if (response === null) return <Loading children={"Loading..."}/>;

    if ("error" in response) {
        if (response.error === "Unauthorized") {
            return (
                <>
                    <Loading children={"Loading..."}/>
                    <Navigate to="/sign-in" replace/>
                </>
            )
        }
        useEffect(() => {
            if (
                response &&
                "error" in response &&
                response.error !== "Unauthorized"
            ) {
                toast.error(response.message, {
                    toastId: "verify-api-error"
                });
            }
        }, [response]);

        return <div>{response.message}</div>
    }

    return <Outlet/>
}