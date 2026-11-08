import {create} from "zustand";

import type {ReactNode} from "react";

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