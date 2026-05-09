import { Toaster } from "@/components/ui/sonner";
import { Footer } from "./Footer";
import { Header } from "./Header";

interface LayoutProps {
  children: React.ReactNode;
  noFooter?: boolean;
}

export function Layout({ children, noFooter = false }: LayoutProps) {
  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />
      <main className="flex-1">{children}</main>
      {!noFooter && <Footer />}
      <Toaster richColors position="top-right" />
    </div>
  );
}
