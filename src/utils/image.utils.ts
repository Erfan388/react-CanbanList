const MAX_PICTURE_BYTES = 900 * 1024;
const MAX_PICTURE_DIMENSION = 1024;
const SUPPORTED_IMAGE_TYPES = ["image/jpeg", "image/png", "image/webp"];
const JPEG_QUALITIES = [0.85, 0.7, 0.55, 0.4];

export async function prepareProfilePicture(file: File): Promise<File> {
    if (!file.type.startsWith("image/")) {
        throw new Error("Please choose an image file.");
    }

    if (!SUPPORTED_IMAGE_TYPES.includes(file.type)) {
        throw new Error("Please choose a JPG, PNG, or WebP image.");
    }

    if (file.size <= MAX_PICTURE_BYTES) {
        return file;
    }

    const image = await loadImage(file);

    let width = image.naturalWidth;
    let height = image.naturalHeight;

    const scale = Math.min(1, MAX_PICTURE_DIMENSION / Math.max(width, height));
    width = Math.max(1, Math.round(width * scale));
    height = Math.max(1, Math.round(height * scale));

    for (let pass = 0; pass < 4; pass++) {
        for (const quality of JPEG_QUALITIES) {
            const blob = await renderJpeg(image, width, height, quality);

            if (blob.size <= MAX_PICTURE_BYTES) {
                return toJpegFile(blob, file.name);
            }
        }

        width = Math.max(1, Math.round(width * 0.75));
        height = Math.max(1, Math.round(height * 0.75));
    }

    throw new Error("This image is too large. Please choose a smaller image.");
}

function loadImage(file: File): Promise<HTMLImageElement> {
    return new Promise((resolve, reject) => {
        const url = URL.createObjectURL(file);
        const image = new Image();

        image.onload = () => {
            URL.revokeObjectURL(url);
            resolve(image);
        };

        image.onerror = () => {
            URL.revokeObjectURL(url);
            reject(new Error("Could not read this image. Please try another one."));
        };

        image.src = url;
    });
}

async function renderJpeg(
    image: HTMLImageElement,
    width: number,
    height: number,
    quality: number,
): Promise<Blob> {
    const canvas = document.createElement("canvas");
    canvas.width = width;
    canvas.height = height;

    const context = canvas.getContext("2d");

    if (!context) {
        throw new Error("Could not process this image. Please try another one.");
    }

    context.fillStyle = "#ffffff";
    context.fillRect(0, 0, width, height);
    context.drawImage(image, 0, 0, width, height);

    return new Promise((resolve, reject) => {
        canvas.toBlob(
            (blob) => {
                if (blob) {
                    resolve(blob);
                } else {
                    reject(new Error("Could not process this image. Please try another one."));
                }
            },
            "image/jpeg",
            quality,
        );
    });
}

function toJpegFile(blob: Blob, originalName: string): File {
    const name = originalName.replace(/\.[^./\\]+$/, "") || "profile-picture";

    return new File([blob], `${name}.jpg`, {
        type: "image/jpeg",
        lastModified: Date.now(),
    });
}
