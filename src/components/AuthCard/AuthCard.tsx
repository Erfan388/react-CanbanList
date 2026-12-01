import type {PropsWithChildren, ReactNode} from "react";

import styles from './AuthCard.module.css';
import {Link} from "react-router";

import RandomButton from "@/components/RandomButton/RandomButton.tsx";

type props = PropsWithChildren <{
    title: string;
    description: string;
    guidance: string;
    toPage: string;
    pageName: string;
}>

export default function AuthCard({children, title, description, guidance, toPage, pageName}: props): ReactNode {
    return <div className={styles['auth-card']}>
        <div className={styles.heading}>
            <h1 className={styles.title}>{title}</h1>
            <p>{description}</p>
            <p>{guidance}<Link to={toPage}>{pageName}</Link></p>
        </div>
        <RandomButton />
        <hr/>
        {children}
    </div>;
}