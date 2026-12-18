import {getLocale} from "next-intl/server";
import {inter, yekan} from "@/lib/font";
import {ThemeProvider} from "@/providers/theme-provider";

export default async function RootLayout({
                                       children,
                                   }: Readonly<{
    children: React.ReactNode;
}>) {
    const locale = await getLocale();
    return (
        <html lang={locale} dir={locale === "fa" ? "rtl" : "ltr"}
            suppressHydrationWarning
            data-scroll-behavior="smooth"
            className={`${inter.variable} ${yekan.variable}`}>
        <body>
        <ThemeProvider>
            {children}
        </ThemeProvider>
        </body>
        </html>
    );
}
