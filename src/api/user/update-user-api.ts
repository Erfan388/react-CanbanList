import type {ResponseDto} from "@/dto/response.dto.ts";
import {getFetch} from "@/utils/fetch.utils.ts";
import type {safeUser} from "@/entities/sign-in-entities.ts";
import {z} from "zod";
import {IdentitySettingsSchema} from "@/schema/identity-settings-schema.ts";
import {ChangePasswordSchema} from "@/schema/change-password-schema.ts";
import type {PictureSettingsSchema} from "@/schema/picture-settings-schema.ts";

export type UpdateUserRequestDto = z.infer<typeof IdentitySettingsSchema> | z.infer<typeof ChangePasswordSchema>| z.infer<typeof PictureSettingsSchema>

export async function updateUserApi(dto: UpdateUserRequestDto): Promise<ResponseDto<safeUser>> {
    return getFetch<safeUser>("/user", {
        method: "PATCH",
        body: generateFormData(dto)
    });
}

function generateFormData(dto: UpdateUserRequestDto): FormData {
    const formData = new FormData();

    Object.entries(dto).forEach(([key, value]) => {
        formData.append(key, value);
    })

    return formData;
}
