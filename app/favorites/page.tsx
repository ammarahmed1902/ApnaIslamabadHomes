import type { Metadata } from "next";
import { FavoritesList } from "@/components/favorites/favorites-list";
import { requireChatGPTUser } from "@/app/chatgpt-auth";

export const metadata: Metadata = { title: "Saved Properties", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function FavoritesPage() {
  const user = await requireChatGPTUser("/favorites");
  return <section className="mx-auto min-h-[60vh] w-full max-w-7xl px-4 py-14 sm:px-6 lg:px-8"><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0044A1]">Your shortlist</p><h1 className="mt-2 text-4xl font-extrabold tracking-tight text-[#001B50]">Saved properties</h1><p className="mt-3 text-sm text-slate-500">Signed in as {user.email}</p><div className="mt-8"><FavoritesList /></div></section>;
}

