import { headers } from "next/headers";
import Script from "next/script";
import "./globals.css";
import { setIp } from "./coolIDforCoolPeople";

export const instant = false;

export default async function RootLayout({
    children
}: LayoutProps<"/">) {
    const headersList = await headers();

    const forwardedFor = headersList.get("x-forwarded-for");

    const ip = forwardedFor
        ? forwardedFor.split(",")[0].trim()
        : headersList.get("x-real-ip") || "unknown";

	setIp(Promise.resolve(ip));

    return (
        <html lang="en" className="h-full antialiased">
            <head>
                <meta name="color-scheme" content="light dark" />
            </head>

            <body className="h-screen flex flex-col overflow-hidden">
                {children}
            </body>
        </html>
    );
}