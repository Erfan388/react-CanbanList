import {
    type ChangeEvent,
    type ComponentProps,
    type ReactNode,
    useId,
    useRef,
} from "react";

import clsx from "clsx";

import Button from "@/components/Button/Button.tsx";

import Avater from "@/components/Avater/Avater.tsx";
import MingcuteDelete2Line from "@/components/icons/MingcuteDelete2Line.tsx";

import styles from "./PictureInput.module.css";

type Props = Omit<ComponentProps<"input">, "type"> & {
    label: string;
    hint: string;
    savedPicture: string | null;
    username: string;
    error?: string | null;
    isUploading?: boolean;
    onRemove: () => void;
};

const DEFAULT_ACCEPT = "image/jpeg,image/png,image/webp";

export default function PictureInput({
                                         className,
                                         label,
                                         hint,
                                         savedPicture,
                                         username,
                                         error,
                                         isUploading = false,
                                         disabled,
                                         accept = DEFAULT_ACCEPT,
                                         onChange,
                                         onRemove,
                                         ...otherProps
                                     }: Props): ReactNode {
    const id = useId();

    const ref = useRef<HTMLInputElement>(null);

    const openFilePicker = (): void => {
        ref.current?.click();
    };

    const handleChange = (event: ChangeEvent<HTMLInputElement>): void => {
        onChange?.(event);

        // Clear the input so selecting the same file again still fires onChange.
        event.target.value = "";
    };

    const isDisabled = disabled || isUploading;

    return (
        <div
            className={clsx(
                styles["picture-input"],
                !!error && styles.error,
                className,
            )}
        >
            <div className={styles["input-box"]}>
                <input
                    {...otherProps}
                    ref={ref}
                    id={id}
                    type="file"
                    accept={accept}
                    disabled={isDisabled}
                    onChange={handleChange}
                />
                <Avater
                    className={styles.avatar}
                    picture={savedPicture}
                    username={username}
                    size={64}
                />
                <div className={styles.text}>
                    <label htmlFor={id}>{label}</label>
                    <div className={styles.hint}>{hint}</div>
                </div>
                <div className={styles.actions}>
                    {savedPicture && (
                        <Button
                            type="button"
                            variant="text"
                            color="danger"
                            disabled={isDisabled}
                            onClick={onRemove}
                        >
                            <MingcuteDelete2Line />
                        </Button>
                    )}
                    <Button
                        type="button"
                        variant="outlined"
                        disabled={isDisabled}
                        onClick={openFilePicker}
                    >
                        {isUploading ? "Uploading…" : "Upload"}
                    </Button>
                </div>
            </div>
            <span className={styles.error} role={error ? "alert" : undefined}>
                {error || "\u00A0"}
            </span>
        </div>
    );
}
