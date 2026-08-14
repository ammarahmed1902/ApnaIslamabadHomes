import Link from "next/link";
import {
  Building2,
  ContactRound,
  FileText,
  Gauge,
  Home,
  Images,
  Mail,
  Settings,
  Users,
  UserRoundSearch,
} from "lucide-react";
import type { AdminPageUser } from "@/lib/server/auth";

const links = [
  ["Overview", "/admin", Gauge],
  ["Properties", "/admin/properties", Home],
  ["Projects", "/admin/projects", Building2],
  ["Agents", "/admin/agents", UserRoundSearch],
  ["Inquiries", "/admin/inquiries", ContactRound],
  ["Blog", "/admin/blog", FileText],
  ["Media", "/admin/media", Images],
  ["Newsletter", "/admin/newsletter", Mail],
  ["Users", "/admin/users", Users],
  ["Settings", "/admin/settings", Settings],
] as const;

export function AdminSidebar({ user }: { user: AdminPageUser }) {
  const navigation = <nav className="space-y-1" aria-label="Admin navigation">{links.map(([label, href, Icon]) => <Link key={href} href={href} className="flex items-center gap-3 rounded-lg px-3 py-2.5 text-sm font-bold text-blue-50/80 transition hover:bg-white/10 hover:text-white"><Icon className="size-4" aria-hidden="true" />{label}</Link>)}</nav>;
  return (
    <>
      <aside className="hidden min-h-screen w-64 shrink-0 bg-[#001B50] p-5 text-white lg:block">
        <Link href="/" className="text-sm font-extrabold tracking-tight">Apna Islamabad Homes</Link>
        <p className="mt-1 text-[11px] font-bold uppercase tracking-[0.18em] text-blue-200/70">Operations</p>
        <div className="mt-8">{navigation}</div>
        <div className="mt-8 border-t border-white/10 pt-5"><p className="truncate text-sm font-bold">{user.displayName}</p><p className="mt-1 text-xs text-blue-200/70">{user.role.replace("_", " ")}</p><a className="mt-4 inline-block text-xs font-bold text-blue-100 underline-offset-4 hover:underline" href="/signout-with-chatgpt?return_to=/">Sign out</a></div>
      </aside>
      <details className="border-b border-slate-200 bg-white lg:hidden">
        <summary className="cursor-pointer px-4 py-4 text-sm font-extrabold text-[#001B50]">Admin navigation</summary>
        <div className="bg-[#001B50] p-4 text-white">{navigation}</div>
      </details>
    </>
  );
}

