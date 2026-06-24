import { Footer } from "@/components/Footer";
import { NavBar } from "@/components/NavBar";

export function PageShell({ children }: { children: React.ReactNode }) {
  return (
    <>
      <NavBar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
