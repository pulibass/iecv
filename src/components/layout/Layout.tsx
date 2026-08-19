import type { ReactNode } from "react";
import Header from "./Header";
import Footer from "./Footer";
import CustomCursor from "../ui/CustomCursor";
import { ENABLE_CUSTOM_CURSOR } from "@/lib/tokens";

export default function Layout({ children }: { children: ReactNode }) {
  return (
    <div style={{ backgroundColor: "#FAF9F8" }}>
      {ENABLE_CUSTOM_CURSOR && <CustomCursor />}
      <Header />
      <main>{children}</main>
      <Footer />
    </div>
  );
}
