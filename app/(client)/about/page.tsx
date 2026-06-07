export default function AboutPage() {
  return (
    <div className="space-y-10">
      <section className="overflow-hidden rounded-[2rem] border border-separator bg-surface p-8 shadow-surface md:p-12">
        <p className="w-fit rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
          About Luxe Cart
        </p>
        <div className="mt-6 grid gap-8 lg:grid-cols-[1.1fr_0.9fr] lg:items-center">
          <div>
            <h1 className="max-w-3xl text-4xl font-bold tracking-tight md:text-6xl">
              We make online shopping simple, fast, and easy to manage.
            </h1>
            <p className="mt-5 max-w-2xl text-lg leading-8 text-muted">
              Luxe Cart is a modern ecommerce demo built with Next.js, Prisma,
              and MySQL. Products are managed from the admin dashboard and shown
              live across the storefront.
            </p>
          </div>

          <div className="rounded-[1.5rem] bg-background p-6">
            <p className="text-sm font-semibold uppercase tracking-[0.2em] text-muted">
              What this app includes
            </p>
            <div className="mt-6 grid gap-4">
              {["Live product data", "Admin product CRUD", "Cart experience"].map(
                (item) => (
                  <div
                    key={item}
                    className="rounded-2xl border border-separator bg-surface p-4 font-semibold"
                  >
                    {item}
                  </div>
                ),
              )}
            </div>
          </div>
        </div>
      </section>

      <section className="grid gap-6 md:grid-cols-3">
        {[
          {
            title: "Built For Learning",
            description:
              "The project shows how frontend pages, API routes, Prisma models, and MySQL data connect together.",
          },
          {
            title: "Admin Friendly",
            description:
              "Product changes from the dashboard can update the customer-facing shop without editing static arrays.",
          },
          {
            title: "Ready To Extend",
            description:
              "You can keep adding models like orders, categories, reviews, and payments as the app grows.",
          },
        ].map((feature) => (
          <article
            key={feature.title}
            className="rounded-[1.5rem] border border-separator bg-surface p-6 shadow-surface"
          >
            <h2 className="text-xl font-bold">{feature.title}</h2>
            <p className="mt-3 leading-7 text-muted">{feature.description}</p>
          </article>
        ))}
      </section>
    </div>
  );
}
