import {type ReactNode, useRef, useState} from "react";

import styles from './CopyBox.module.css';
import Button from "@/components/Button/Button.tsx";
import CheckFillIcon from "@iconify-react/mingcute/check-fill";

type copyStatus = "idle" | "copied";

type Props = {
    label: string;
    value: string;
}

export default function CopyBox({label, value}: Props): ReactNode {
    const [status, setStatus] = useState<copyStatus>("idle")
    const timeOut = useRef<number>(undefined)

    const handleCopyButtonClick = async (): Promise<void> => {
        await navigator.clipboard.writeText(value);

        setStatus("copied");
        clearInterval(timeOut.current);

        timeOut.current = window.setTimeout(() => {
            setStatus("idle")
        }, 1000)
    }

    return <div className={styles['copy-box']}>
        <div className={styles.label}>{label}</div>
        <div className={styles.box}>
            <div className={styles.value}>{value}</div>
            <Button onClick={handleCopyButtonClick}>{
                status === "idle" ? "Copy" : <CheckFillIcon />
            }</Button>
        </div>
    </div>;
}