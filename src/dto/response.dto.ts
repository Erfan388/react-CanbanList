export type ResponseDto<Tresult = void> = {
    message: string;
} & (
    | (Tresult extends void ? { result?: undefined } : { result: Tresult })
    | { error: string }
    );