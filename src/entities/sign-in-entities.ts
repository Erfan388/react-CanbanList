export type signEntities = {
    id: string;
    username: string,
    password: string,
    email: string | null,
    picture: string | null,
}

export type safeUser = Omit<signEntities, "password">