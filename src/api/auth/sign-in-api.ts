import type {signInEntities} from "@/entities/sign-in-entities.ts";
import type {ResponseDto} from "@/dto/response.dto.ts";
import {getFetch} from "@/utils/fetch.utils.ts";


export type signInDto = Pick<signInEntities, "username" | "password">

export async function signInApi(values : signInDto): Promise<ResponseDto> {
    return getFetch("/auth/sign-in", {
        method: "POST",
        body: JSON.stringify(values),
    }) ;
}