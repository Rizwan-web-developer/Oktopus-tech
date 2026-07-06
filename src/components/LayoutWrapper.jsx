"use client";

import { usePathname } from "next/navigation";
import Navbar from "./Navbar"; 
import Footer from "./Footer"; 

export default function LayoutWrapper({ children }) {
  const pathname = usePathname();

  const staticRoutes = [
    "/",
    "/about",
    "/contact",
    "/services/web-development",
    "/services/graphic-designing",
    "/services/seo",
    "/services/social-media-marketing",
    "/services/ai-automation",
    "/services/web-hosting",
  ];

  const isAdmin = pathname.startsWith("/admin");

  // 🌟 FIX: Yahan "/blog" ko "/blogs" kar diya kyunke aapke folder ka naam "blogs" hai
  const isBlogRoute = pathname === "/blogs" || pathname.startsWith("/blogs/");

  const isStaticRoute = staticRoutes.includes(pathname);
  const isValidPage = isStaticRoute || isBlogRoute;

  const shouldHide = isAdmin || !isValidPage;

  return (
    <>
      {!shouldHide && <Navbar />}
      {/* 🌟 FIX: class="transformcapitalize" ko badal kar "capitalize" kar diya */}
      <main className="flex-grow capitalize">{children}</main>
      {!shouldHide && <Footer />}
    </>
  );
}