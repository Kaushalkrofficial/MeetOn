"use client";

import { SessionProvider } from "next-auth/react";
import { ToastContainer } from "react-toastify";
import { ThemeProvider } from "next-themes";

export function Providers({ children, session }) {
    return (
        <SessionProvider session={session}>
            <ThemeProvider attribute="class">
                {children}
                <ToastContainer position="top-right" autoClose={3000} />
            </ThemeProvider>
        </SessionProvider>
    );
}