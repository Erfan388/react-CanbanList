import {create} from "zustand";

import type {ResponseDto} from "@/dto/response.dto.ts";
import type {safeUser} from "@/entities/sign-in-entities.ts";
import {getUserApi} from "@/api/user/get-user-api.ts";

type UserStore = {
    response: ResponseDto<safeUser> | null;
    isLoading: boolean;
    loadUser: () => Promise<void>;
    setUserResponse: (response: ResponseDto<safeUser>) => void;
};

export const useUserStore = create<UserStore>()((set) => ({
    response: null,
    isLoading: false,
    loadUser: async () => {
        set({isLoading: true});

        const response = await getUserApi();

        set({response, isLoading: false});
    },
    setUserResponse: (response) => set({response}),
}));
