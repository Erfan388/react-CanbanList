import type {ResponseDto} from "@/dto/response.dto.ts";
import {getFetch} from "@/utils/fetch.utils.ts";
import type {safeUser} from "@/entities/sign-in-entities.ts";


export async function VerifyApi(): Promise<ResponseDto<safeUser>> {
    return getFetch<safeUser>("/auth/verify") ;
}