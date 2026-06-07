import { getServerSession } from "next-auth";

import { authOptions } from "@/auth";

const stats = [
  { label: "Revenue", value: "$24,890", change: "+18%" },
  { label: "Orders", value: "1,248", change: "+12%" },
  { label: "Products", value: "86", change: "+6 new" },
  { label: "Customers", value: "8,420", change: "+22%" },
];

const recentOrders = [
  { id: "#LC-1024", customer: "Maya Chen", total: "$182", status: "Paid" },
  { id: "#LC-1025", customer: "Aiden Lee", total: "$96", status: "Packing" },
  { id: "#LC-1026", customer: "Nora Smith", total: "$248", status: "Shipped" },
];

export default async function AdminDashboardPage() {
  const session = await getServerSession(authOptions);

  return (
    <section className="space-y-8">
      <div className="rounded-[2rem] border border-separator bg-surface p-8 shadow-surface">
        <p className="w-fit rounded-full bg-accent/10 px-4 py-2 text-sm font-semibold text-accent">
          Welcome back
        </p>
        <h2 className="mt-5 text-4xl font-bold tracking-tight">
          {session?.user?.name ?? "Admin"} dashboard
        </h2>
        <p className="mt-3 max-w-2xl text-muted">
          Track store performance, monitor orders, and manage ecommerce activity
          from one protected admin screen.
        </p>
      </div>

      <div className="grid gap-4 md:grid-cols-4">
        {stats.map((stat) => (
          <article
            key={stat.label}
            className="rounded-[1.5rem] border border-separator bg-surface p-5 shadow-surface"
          >
            <p className="text-sm text-muted">{stat.label}</p>
            <div className="mt-4 flex items-end justify-between gap-3">
              <h3 className="text-3xl font-bold">{stat.value}</h3>
              <span className="rounded-full bg-success/15 px-3 py-1 text-xs font-bold text-success">
                {stat.change}
              </span>
            </div>
          </article>
        ))}
      </div>

      <div className="grid gap-6 lg:grid-cols-[1fr_380px]">
        <div
          className="rounded-[1.5rem] border border-separator bg-surface p-6 shadow-surface"
          id="orders"
        >
          <h3 className="text-2xl font-bold">Recent orders</h3>
          <div className="mt-6 space-y-3">
            {recentOrders.map((order) => (
              <div
                key={order.id}
                className="grid gap-3 rounded-2xl bg-background p-4 text-sm sm:grid-cols-4"
              >
                <span className="font-bold">{order.id}</span>
                <span>{order.customer}</span>
                <span>{order.total}</span>
                <span className="font-semibold text-accent">{order.status}</span>
              </div>
            ))}
          </div>
        </div>

        <aside
          className="rounded-[1.5rem] border border-separator bg-surface p-6 shadow-surface"
          id="products"
        >
          <h3 className="text-2xl font-bold">Quick actions</h3>
          <div className="mt-6 space-y-3">
            <a
              className="button button--primary button--lg w-full rounded-full"
              href="/admin/products"
            >
              Add product
            </a>
            <button className="button button--tertiary button--lg w-full rounded-full">
              Review orders
            </button>
            <button className="button button--tertiary button--lg w-full rounded-full">
              Export report
            </button>
          </div>
        </aside>
      </div>
    </section>
  );
}
