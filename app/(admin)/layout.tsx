const adminLinks = [
  { label: "Dashboard", href: "/admin/dashboard" },
  { label: "Products", href: "/admin/products" },
  { label: "Orders", href: "/admin/dashboard#orders" },
  { label: "Customers", href: "/admin/dashboard#customers" },
];

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="min-h-screen bg-background text-foreground">
      <aside className="fixed left-0 top-0 hidden h-screen w-72 border-r border-separator bg-surface p-6 lg:block">
        <a className="text-2xl font-bold" href="/admin/dashboard">
          Luxe Admin
        </a>
        <nav className="mt-10 space-y-2">
          {adminLinks.map((link) => (
            <a
              key={link.href}
              className="block rounded-2xl px-4 py-3 font-semibold text-muted transition hover:bg-accent/10 hover:text-accent"
              href={link.href}
            >
              {link.label}
            </a>
          ))}
        </nav>
      </aside>

      <div className="lg:pl-72">
        <header className="sticky top-0 z-30 border-b border-separator bg-background/80 backdrop-blur">
          <div className="flex h-16 items-center justify-between gap-4 px-6">
            <div>
              <p className="text-xs uppercase tracking-[0.2em] text-muted">
                Admin panel
              </p>
              <h1 className="font-bold">Store Management</h1>
            </div>
            <div className="flex items-center gap-3">
              <a
                className="hidden rounded-full border border-separator px-4 py-2 text-sm font-semibold text-muted transition hover:border-accent hover:text-accent sm:block"
                href="/"
              >
                View store
              </a>
              <a
                className="rounded-full bg-danger px-4 py-2 text-sm font-semibold text-white"
                href="/api/auth/signout"
              >
                Sign out
              </a>
            </div>
          </div>
        </header>

        <main className="container mx-auto max-w-7xl px-6 py-8">{children}</main>
      </div>
    </div>
  );
}
