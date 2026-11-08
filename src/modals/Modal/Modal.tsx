import {type ComponentProps, type ReactNode, type PointerEvent, useRef, useLayoutEffect} from "react";

import styles from './Modal.module.css';
import IconButton from "@/components/IconButton/IconButton.tsx";
import CloseLineIcon from '@iconify-react/mingcute/close-line';
import clsx from "clsx";
import {useModalStore} from "@/stores/modal-store.ts";

type Props = ComponentProps<"dialog"> & {
    ContentClassName?: string;
    heading: string;
};


export default function Modal({
                                  className,
                                  ContentClassName,
                                  onPointerDown,
                                  heading,
                                  children,
                                  ...otherProps
                              }: Props): ReactNode {

    const closeModal = useModalStore(state => state.closeModal);

    const ref = useRef<HTMLDialogElement>(null);

    useLayoutEffect(() => {
        ref.current?.showModal();
    }, [])

    const handleDialogClick = (event: PointerEvent<HTMLDialogElement>): void => {
        if (event.target === event.currentTarget) {
            closeModal();
        } else {
            onPointerDown?.(event);
        }
    };

    const handleCloseClick = () => {
        closeModal();
    };

    return (
        <dialog
            onPointerDown={handleDialogClick} ref={ref} className={clsx(styles.modal, className)}
            {...otherProps}>
            <header className={styles.header}>{heading}
                <div className={styles.actions}>
                    <IconButton onClick={handleCloseClick}>
                        <CloseLineIcon height="1em"/>
                    </IconButton>
                </div>
            </header>
            <main className={ContentClassName}>{children}</main>
        </dialog>
    )
}