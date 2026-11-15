import type {ReactNode} from "react";

import styles from './SingInPage.module.css';
import SignInForm from "@/pages/SingInPage/components/SignInForm/SignInForm.tsx";
import AuthCard from "@/components/AuthCard/AuthCard.tsx";

export default function SingInPage(): ReactNode {
    return <div className={styles['sing-in-page']}>
        <AuthCard>
            <SignInForm/>
        </AuthCard>
    </div>;
}