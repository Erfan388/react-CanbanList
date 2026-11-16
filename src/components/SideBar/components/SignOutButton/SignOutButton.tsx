import type {ReactNode} from "react";

import ExitIcon from "@iconify-react/iconamoon/exit";
import SideBarItem from "@/components/SideBar/components/SideBarItem/SideBarItem.tsx";
import {useNavigate} from "react-router";

import {toast} from "react-toastify";
import {signOutApi} from "@/api/auth/sign-out-api.ts";

export default function SignOutButton(): ReactNode {

    const navigate = useNavigate();

    const handleSignOutButton = async () => {

        const data = await signOutApi()

        if ("error" in data) {
            toast.error(data.message)
            return;
        }

        navigate("/sign-in");
        toast.success(data.message);
    }
    return <SideBarItem
        id="sign out"
        title="Sign Out"
        color="gray"
        icon={<ExitIcon height="30px"/>}
        onClick={handleSignOutButton}
    />
}