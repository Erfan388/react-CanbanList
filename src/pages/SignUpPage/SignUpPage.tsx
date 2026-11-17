import type {ReactNode} from "react";

import styles from './SignUpPage.module.css';
import AuthCard from "@/components/AuthCard/AuthCard.tsx";
import SignUpForm from "./components/SignupForm/SignUpForm.tsx";


export default function SignUpPage(): ReactNode {
    return <div className={styles['sign-up-page']}>
        <AuthCard title={"welcome!"} description={"Enter your username and password to create an account"}
                  guidance={"Already have an account let's "} toPage={"/sign-in"} pageName={"sign in"}>
            <SignUpForm/>
        </AuthCard>
    </div>;
}