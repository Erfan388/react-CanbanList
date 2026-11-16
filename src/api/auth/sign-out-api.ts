import type {ResponseDto} from "@/dto/response.dto.ts";
import {getFetch} from "@/utils/fetch.utils.ts";



export async function signOutApi(): Promise<ResponseDto> {
    return getFetch("/auth/sign-Out", {
        method: "DELETE",
    }) ;
}