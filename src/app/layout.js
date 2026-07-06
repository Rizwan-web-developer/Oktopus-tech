import { Geist, Geist_Mono, Syne } from "next/font/google";
import "./globals.css";
import LayoutWrapper from "@/components/LayoutWrapper"; // Naya Wrapper import kiya



const SyneFont = Syne({
  variable: "--font-syne", // Iska variable name unique rakha
  subsets: ["latin"],
});


export const metadata = {
  title: "Oktopus Tech | Enterprise Web Development & Digital Solutions",
  description: "Oktopus Tech is a leading digital agency specializing in custom web development, e-commerce solutions, enterprise SEO, and AI automation. Scale your business today!",
  icons: {
    icon: "/favicon.ico", 
  },
};

export default function RootLayout({ children }) {
  return (
    <html
      lang="en"
      className={`${SyneFont.className} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col relative" suppressHydrationWarning>
        {/* Saari dynamic hiding/showing yeh wrapper handle karega */}
        <LayoutWrapper>{children}</LayoutWrapper>
      </body>
    </html>
  );
}