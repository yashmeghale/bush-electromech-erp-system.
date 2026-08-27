import "./globals.css";
import type { Metadata } from "next";
export const metadata: Metadata = { title: "Bush Electromech ERP", description: "Web-based ERP system" };
export default function RootLayout({children}:{children:React.ReactNode}) { return <html lang="en"><body>{children}</body></html>; }