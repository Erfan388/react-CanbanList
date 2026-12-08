import {type ReactNode} from "react";

import RootLayout from "@/Layouts/RouteLayout/RootLayout.tsx";
import {Routes, Route} from "react-router";

import HomePage from "@/pages/HomePage/HomePage.tsx";
import SingInPage from "@/pages/SingInPage/SingInPage.tsx";
import SignUpPage from "@/pages/SignUpPage/SignUpPage.tsx";

import AuthLayout from "@/Layouts/AuthLayout/AuthLayout.tsx";
import BoardPage from "@/pages/BoardPage/BoardPage.tsx";

import SignedInOnlyGuard from "@/gaurds/SignedInOnlyGaurd.tsx";
import GuestOnlyGuard from "@/gaurds/GuestOnlyGaurd.tsx";

import UndefindPage from "@/pages/UndefindPage/UndefindPage.tsx";
import SettingsPage from "@/pages/SettingsPage/SettingsPage.tsx";


import("./components/boardCard/boardCard.tsx");

export default function App(): ReactNode {
    return (
        <Routes>
            <Route element={<AuthLayout/>}>
                <Route element={<GuestOnlyGuard/>}>
                    <Route path="sign-in" element={<SingInPage/>}/>
                    <Route path="sign-up" element={<SignUpPage/>}/>
                </Route>
            </Route>
            <Route element={<RootLayout/>}>
                <Route element={<SignedInOnlyGuard/>}>
                    <Route index element={<HomePage/>}/>
                    <Route path="board/:boardId" element={<BoardPage/>}/>
                    <Route path="setting" element={<SettingsPage />}/>
                </Route>
                <Route path="*" element={<UndefindPage/>}/>
            </Route>
        </Routes>
    )
};

