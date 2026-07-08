import type { Metadata } from "next";
import "./globals.css";
import { Toaster } from "react-hot-toast";
import ClientProvider from "@/components/ClientProvider";
import ReduxProvider from "@/components/ReduxProvider";
export const metadata: Metadata = {
  title: "Price Tracker",
  description: "Pracker Tracker Tracks The price of the product",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html>
      <body suppressHydrationWarning>
        <ClientProvider>
          <ReduxProvider>{children}</ReduxProvider>
          <Toaster position="top-right" />
        </ClientProvider>
      </body>
    </html>
  );
}
