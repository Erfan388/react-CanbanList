import type {ReactNode} from "react";

import styles from './SignUpPage.module.css';
import AuthCard from "@/components/AuthCard/AuthCard.tsx";
import SignUpForm from "./components/SignupForm/SignUpForm.tsx";


export default function SignUpPage(): ReactNode {
    return <div className={styles['sign-up-page']}>
        <AuthCard>
            <SignUpForm/>
        </AuthCard>
    </div>;
}