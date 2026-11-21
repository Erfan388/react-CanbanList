import type {ReactNode} from "react";

import Button from "@/components/Button/Button.tsx";
import {useNavigate} from "react-router";
import {toast} from "react-toastify";
import {RandomApi} from "@/api/auth/random-api.ts";
import RandomCredentials from "@/components/RandomCredentials/RandomCredentials.tsx";

export default function RandomButton(): ReactNode {


    const navigate = useNavigate();

    const handleRandomUserButton = async () => {

        const data = await RandomApi()

        if ("error" in data) {
            toast.error(data.message)
            return;
        }

        navigate("/");
        toast.success(data.message);
        toast(<RandomCredentials
                username={data.result.username}
                password={data.result.password}/>,
            {autoClose: false}
        );
    }
    return <Button variant="outlined" color="primary" onClick={handleRandomUserButton}>Use a random account</Button>;
}