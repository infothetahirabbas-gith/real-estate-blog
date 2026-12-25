import { redirect } from "next/navigation";
import { currentAdmin } from "@/lib/auth";
import AdminClient from "@/components/AdminClient";
import { pageMeta } from "@/lib/seo";
export const dynamic = "force-dynamic";
export const metadata = pageMeta("Admin CMS", "Editorial CMS.", "/admin/", { noindex: true });
export default async function AdminPage() {
  const admin = await currentAdmin();
  if (!admin) redirect("/admin/login/");
  return (
    <div className="wrap py-10">
      <p className="text-xs font-bold uppercase tracking-[0.25em] text-[#b98a2f]">Signed in as {admin}</p>
      <h1 className="font-display text-4xl font-bold mt-2 mb-8">Editorial CMS</h1>
      <AdminClient />
    </div>
  );
}
