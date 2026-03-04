import Navbar from "@/components/layout/Navbar";
import Footer from "@/components/layout/Footer";
import Sidebar from "@/components/layout/Sidebar";

export default function AuthenLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <Sidebar>
      <Navbar />
      <main className="min-h-screen">{children}</main>
      <Footer />
    </Sidebar>
  );
}
