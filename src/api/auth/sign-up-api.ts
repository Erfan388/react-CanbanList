import type {signEntities} from "@/entities/sign-in-entities.ts";
import type {ResponseDto} from "@/dto/response.dto.ts";
import {getFetch} from "@/utils/fetch.utils.ts";


export type signUpDto = Pick<signEntities, "username" | "password">

export async function signUpApi(values : signUpDto): Promise<ResponseDto> {
    return getFetch("/auth/sign-up", {
        method: "POST",
        body: JSON.stringify(values),
    }) ;
}