import {type ReactNode, useEffect, useState} from "react";

import styles from './Avater.module.css';
import type {signEntities} from "@/entities/sign-in-entities.ts";
import {generatePictureUrl} from "@/utils/url.utils.ts";
import Initials from "@/components/Intials/Initials.tsx";
import clsx from "clsx";

type Props = Pick<signEntities, "picture" | "username"> & {
    className?: string;
    size?: number;
}

export default function Avater({picture, username, className, size = 24}: Props): ReactNode {

    const [hasError, setHasError] = useState<boolean>(false)
    useEffect(() => {
        setHasError(false)
    }, [picture]);

    if (!picture || hasError) {
        return <Initials className={className} title={username} color={"blue"} size={size}/>
    }

    return <img className={clsx(styles.avater, className)}
                src={generatePictureUrl(picture)}
                alt=""
                width={size}
                height={size}
                onError={() => setHasError(true)}
    />
}