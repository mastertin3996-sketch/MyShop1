import { prisma } from "@/lib/prisma";
import { formatPrice } from "@/lib/format";

export const dynamic = "force-dynamic";

export default async function Home() {
  const products = await prisma.product.findMany({
    orderBy: { createdAt: "asc" },
  });

  return (
    <main className="mx-auto max-w-5xl px-6 py-12">
      <header className="mb-10">
        <h1 className="text-3xl font-bold tracking-tight">MyShop1</h1>
        <p className="mt-1 text-sm text-gray-500">
          Демо інтернет-магазин на Next.js 16 + Prisma 7
        </p>
      </header>

      {products.length === 0 ? (
        <p className="text-gray-500">
          Товарів поки немає. Запустіть{" "}
          <code className="rounded bg-gray-100 px-1 py-0.5 dark:bg-gray-800">
            npm run seed
          </code>
          .
        </p>
      ) : (
        <ul className="grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {products.map((p) => (
            <li
              key={p.id}
              className="flex flex-col rounded-xl border border-gray-200 p-5 transition-shadow hover:shadow-md dark:border-gray-800"
            >
              <h2 className="font-semibold">{p.name}</h2>
              {p.description && (
                <p className="mt-1 flex-1 text-sm text-gray-500">
                  {p.description}
                </p>
              )}
              <div className="mt-4 flex items-center justify-between">
                <span className="text-lg font-bold">
                  {formatPrice(p.price)}
                </span>
                <span
                  className={
                    p.stock > 0
                      ? "text-xs text-green-600"
                      : "text-xs text-red-500"
                  }
                >
                  {p.stock > 0 ? `В наявності: ${p.stock}` : "Немає"}
                </span>
              </div>
            </li>
          ))}
        </ul>
      )}
    </main>
  );
}
