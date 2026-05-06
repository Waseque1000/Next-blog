import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata = {
  title: "BlogFlow | Premium Blogging Experience",
  description: "A modern, highly animated blogging platform for creative minds.",
  keywords: ["blog", "nextjs", "framer motion", "premium ui"],
};

export default function RootLayout({ children }) {
  return (
    <html lang="en">
      <body className={`${inter.className} min-h-screen antialiased bg-white text-black`}>
        {children}
      </body>
    </html>
  );
}
