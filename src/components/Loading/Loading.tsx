import type {PropsWithChildren, ReactNode} from "react";

import styles from './Loading.module.css';

type Props = PropsWithChildren;

export default function Loading({children} :Props): ReactNode {
    return <div className={styles.loading}>
        {children}
    </div>;
}