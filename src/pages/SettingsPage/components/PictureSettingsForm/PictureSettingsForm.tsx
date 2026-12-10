import {type ReactNode, useState} from "react";

import {toast} from "react-toastify";

import {updateUserApi} from "@/api/user/update-user-api.ts";

import PictureInput from "@/components/PictureInput/PictureInput.tsx";
import {prepareProfilePicture} from "@/utils/image.utils.ts";

import styles from "./PictureSettingsForm.module.css";

type Props = {
    savedPicture: string | null;
    username: string;
    onSubmit?: () => void | Promise<void>;
};

export default function PictureSettingsForm({
                                                savedPicture,
                                                username,
                                                onSubmit,
                                            }: Props): ReactNode {
    const [error, setError] = useState<string | null>(null);
    const [isUploading, setIsUploading] = useState<boolean>(false);

    const updatePicture = async (picture: File | ""): Promise<void> => {
        setError(null);
        setIsUploading(true);

        try {
            const preparedPicture = picture === "" ? "" : await prepareProfilePicture(picture);
            const response = await updateUserApi({ picture: preparedPicture });

            if ("error" in response) {
                setError(response.message);
                toast.error(response.message);
                return;
            }

            toast.success(response.message);
            await onSubmit?.();
        } catch (error) {
            const message = error instanceof Error ? error.message :
                "Something went wrong. Please try again.";

            setError(message);
            toast.error(message);
        } finally {
            setIsUploading(false);
        }
    };

    return (
        <div className={styles["picture-settings-form"]}>
            <PictureInput
                label="Profile Picture"
                hint="Upload a JPG, PNG, or WebP image. Large photos are resized automatically."
                savedPicture={savedPicture}
                username={username}
                error={error}
                isUploading={isUploading}
                onChange={(e) => void updatePicture(e.currentTarget.files?.[0] ?? "")}
                onRemove={() => void updatePicture("")}
            />
        </div>
    );
}
