import type {ReactNode} from "react";

import styles from './AuthLayout.module.css';

import {Outlet} from "react-router";
import Footer from "@/components/footer/Footer.tsx";

export default function AuthLayout(): ReactNode {
    return <div className={styles['auth-layout']}>
        <main>
            <Outlet/>
        </main>
        <Footer/>
    </div>;
}