import type {ReactNode} from "react";

import styles from './Avater.module.css';
import type {signEntities} from "@/entities/sign-in-entities.ts";
import {generatePictureUrl} from "@/utils/url.utils.ts";
import Initials from "@/components/Intials/Initials.tsx";

type Props = Pick<signEntities, "picture" | "username">

export default function Avater({picture, username} : Props): ReactNode {

    if (!picture) {
        return <Initials title={username} color={"blue"} />
    }

    return <img className={styles.avater}
    src={generatePictureUrl(picture)}
    alt=""
    width={24}
    height={24}
    />
}