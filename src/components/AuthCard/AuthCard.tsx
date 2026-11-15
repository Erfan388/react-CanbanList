import type {PropsWithChildren, ReactNode} from "react";

import styles from './AuthCard.module.css';
import {Link} from "react-router";

type props = PropsWithChildren;

export default function AuthCard({children}: props): ReactNode {
    return <div className={styles['auth-card']}>
        <div className={styles.heading}>
            <h1 className={styles.title}>welcome</h1>
            <p>Enter your Credentials to register!</p>
            <p>don't have an account Yet! <Link to={"/sing-up"}>Sign up</Link></p>
        </div>
        {children}
    </div>;
}