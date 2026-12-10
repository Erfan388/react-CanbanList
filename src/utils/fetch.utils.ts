import type {ResponseDto} from "@/dto/response.dto.ts";

import.meta.env.BASE_URL

export async function getFetch<TResult = void>(
    url: string,
    init?: RequestInit,
): Promise<ResponseDto<TResult>> {
    try {
        const response = await fetch(prepareUrl(url), prepareInit(init));

        if (response.status === 413) {
            return {
                message: "The file is too large to upload. Please choose a smaller file.",
                error: "Payload Too Large",
            };
        }

        const contentType = response.headers.get("content-type") ?? "";

        if (!contentType.includes("application/json")) {
            return {
                message: `Request failed with status ${response.status}. Please try again later.`,
                error: `HTTP ${response.status}`,
            };
        }

        const data = await response.json();
        return data as ResponseDto<TResult>;
    } catch (error) {
        console.error(error);
        return {
            message: "Something went wrong! Please try again later.",
            error: "Fetch Error",
        };
    }
}

function prepareUrl(url: string): string {
    const finalUrl = `${import.meta.env.VITE_API_BASE_URL}${url}`;

    console.log("API URL:", finalUrl);

    return finalUrl;
}

function prepareInit(init?: RequestInit): RequestInit {
    const headers = new Headers(init?.headers);

    if (!(init?.body instanceof FormData)) {
        headers.set("content-type", "application/json");
    }

    return {
        credentials: "include",
        ...init,
        headers
    };
}