"use client";

import { usePathname } from "next/navigation";
import Cursor from "./Cursor";
import Navbar from "./Navbar";

export default function SiteChrome() {
  if (usePathname().startsWith("/keystatic")) return null;
  return (
    <>
      <Cursor />
      <Navbar />
    </>
  );
}