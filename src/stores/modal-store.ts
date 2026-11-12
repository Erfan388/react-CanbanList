import type {ReactNode} from "react";

import {create} from "zustand";

type RenderModal = () => ReactNode;

type ModalStore = {
    renderModal: ReactNode | null;
    showModal: (renderModal: RenderModal) => void;
    closeModal: () => void;
}

export const useModalStore = create<ModalStore>()((set) => ({
        renderModal: null,
        showModal: (renderModal) => set(() => ({ renderModal : renderModal() })),
        closeModal: () => set(() => ({renderModal : null})),
    })
);