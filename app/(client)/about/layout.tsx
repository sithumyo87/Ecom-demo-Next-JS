export default function AboutLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <section className="py-8 md:py-10">
      <div className="mx-auto max-w-6xl">
        {children}
      </div>
    </section>
  );
}
