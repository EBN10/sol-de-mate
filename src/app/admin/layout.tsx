import { AdminShell } from "./_components/admin-shell";
import { ensureCatalogSeeded } from "~/server/db/catalog-seed";
import { getSession } from "~/server/better-auth/server";

export const dynamic = "force-dynamic";
export const revalidate = 0;

export default async function AdminLayout({
  children,
}: Readonly<{ children: React.ReactNode }>) {
  await ensureCatalogSeeded();
  const session = await getSession();

  return (
    <AdminShell
      admin={{
        name: session?.user.name ?? "Administrador",
        email: session?.user.email ?? "admin@soldemate.com",
        image: session?.user.image ?? null,
      }}
    >
      {children}
    </AdminShell>
  );
}
