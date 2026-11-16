import {type ReactNode} from "react";

import RootLayout from "@/Layouts/RouteLayout/RootLayout.tsx";
import {Routes, Route} from "react-router";

import HomePage from "@/pages/HomePage/HomePage.tsx";
import BoardPage from "@/pages/BoardPage/BoardPage.tsx";
import UndefindPage from "@/pages/UndefindPage/UndefindPage.tsx";
import AuthLayout from "@/Layouts/AuthLayout/AuthLayout.tsx";
import SingInPage from "@/pages/SingInPage/SingInPage.tsx";
import SignUpPage from "@/pages/SignUpPage/SignUpPage.tsx";


import("./components/boardCard/boardCard.tsx");

export default function App(): ReactNode {
    return (
        <Routes>
            <Route element={<AuthLayout/>}>
                <Route path="sign-up" element={<SignUpPage />}/>
                <Route path="sign-in" element={<SingInPage />}/>
            </Route>
            <Route element={<RootLayout/>}>
                <Route index element={<HomePage/>}/>
                <Route path="board/:boardId" element={<BoardPage/>}/>
                <Route path="*" element={<UndefindPage/>}/>
            </Route>
        </Routes>
    )
};

