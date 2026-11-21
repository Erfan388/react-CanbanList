import type {ResponseDto} from "@/dto/response.dto.ts";
import {getFetch} from "@/utils/fetch.utils.ts";
import type {signEntities} from "@/entities/sign-in-entities.ts";

type randomUser = Pick<signEntities, "username" | "password">;

export async function RandomApi(): Promise<ResponseDto<randomUserRa>> {
    return getFetch("/auth/random", {
        method: "POST",
    }) ;
}