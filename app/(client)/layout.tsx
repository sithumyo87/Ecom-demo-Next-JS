import { Navbar } from "@/components/navbar";

export default function ClientLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="relative flex min-h-screen flex-col">
      <Navbar />
      <main className="container mx-auto max-w-7xl flex-grow px-6 pt-16">
        {children}
      </main>
      <footer className="w-full border-t border-separator py-6">
        <div className="container mx-auto flex max-w-7xl flex-col items-center justify-between gap-3 px-6 text-sm text-muted md:flex-row">
          <p>Luxe Cart ecommerce</p>
          <p>Fast shipping, simple returns, secure checkout.</p>
        </div>
      </footer>
    </div>
  );
}
