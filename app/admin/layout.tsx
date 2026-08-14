import { AdminSidebar } from "@/components/admin/admin-sidebar";
import { requireAdminUser } from "@/lib/server/auth";

export const dynamic = "force-dynamic";

export default async function AdminLayout({ children }: { children: React.ReactNode }) {
  const user = await requireAdminUser("/admin");
  return <div className="min-h-screen bg-[#F7F9FC] lg:flex"><AdminSidebar user={user} /><div className="min-w-0 flex-1"><div className="mx-auto w-full max-w-[1440px] px-4 py-8 sm:px-6 lg:px-8">{children}</div></div></div>;
}

