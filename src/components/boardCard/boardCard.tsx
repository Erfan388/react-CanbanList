import {type ReactNode} from "react";

import styles from "@/components/boardCard/boardCard.module.css"
import clsx from "clsx";
import {Link} from "react-router"
import type {BoardType} from "@/types/board.ts";
import MingcuteEdit2Line from "@/components/icons/MingcuteEdit2Line.tsx";
import IconButton from "@/components/IconButton/IconButton.tsx";
import BoardModal from "@/modals/BoardModal/BoardModal.tsx";
import {useModalStore} from "@/stores/modal-store.ts";

type BoardCardProps = {
    board: BoardType;
}


export default function BoardCard({board}: BoardCardProps): ReactNode {
const showModal = useModalStore(state => state.showModal)

   const handleEditButtonClick = () => {
       showModal(() =>
           <BoardModal boardId={board.id} defaultValues={board} />
       )
   }
    return (
        <div className={clsx(styles["board-card"], board.color)}>
            <div className={clsx(styles.board)}>
                <div className={styles.cover}></div>
                <div className={styles.content}>
                    <div className={styles.header}>
                        <Link className={styles.title} to={`/board/${board.id}`}>{board.title}</Link>
                        <IconButton onClick={handleEditButtonClick}>
                            <MingcuteEdit2Line/>
                        </IconButton>
                    </div>
                    <p className={styles.description}>
                        {board.description}
                    </p>
                </div>
            </div>
        </div>
    )
}