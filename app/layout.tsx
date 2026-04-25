import type { Metadata } from "next";
import "@/styles/globals.css";

export const metadata: Metadata = {
  title: "Crown of Krishna | Poshak, Pagri & Deity Accessories",
  description:
    "Wholesale and retail contact links for Crown of Krishna, offering Laddu Gopal Poshak, Pagri and all deity accessories.",
  icons: {
    icon: "/crown-icon.png"
  }
};

export default function RootLayout({
  children
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body>{children}</body>
    </html>
  );
}
