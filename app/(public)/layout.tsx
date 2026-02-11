import Header from "@/components/Header";
import Footer from "@/components/Footer";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Public Profile",
  description: "Verified developer profile with real engineering proof.",
};

export default function PublicProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen">
      {/* Non-sticky wrapper */}
      <div className="relative">
        <Header />
      </div>

      <main>{children}</main>
      <Footer />
    </div>
  );
}
