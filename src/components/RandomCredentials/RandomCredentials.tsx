import type {ReactNode} from "react";

import styles from './RandomCredentials.module.css';
import CopyBox from "@/components/CopyBox/CopyBox.tsx";

type Props = {
    username: string;
    password: string;
}

export default function RandomCredentials({username, password}: Props): ReactNode {
    return <div className={styles['random-credentials']}>
        <CopyBox label={"username"} value={username} />
        <CopyBox label={"password"} value={password} />
    </div>;
}