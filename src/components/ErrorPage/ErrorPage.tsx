import type {ReactNode} from "react";

import styles from './ErrorPage.module.css';
import {Link} from "react-router";

export default function ErrorPage(): ReactNode {
    return <div className={styles['ErrorBoundary']}>
        <h2 className={styles.title}> There is an Error, Please try again later.</h2>
        <Link to={"/"} className={styles.link}> return to home page </Link>
    </div>;
}