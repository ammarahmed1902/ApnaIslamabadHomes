import type { Metadata } from "next";
import Link from "next/link";
import { Heart, LogOut, UserRound } from "lucide-react";
import { chatGPTSignOutPath, requireChatGPTUser } from "@/app/chatgpt-auth";

export const metadata: Metadata = { title: "Your Account", robots: { index: false, follow: false } };
export const dynamic = "force-dynamic";

export default async function AccountPage() { const user = await requireChatGPTUser("/account"); return <section className="mx-auto min-h-[60vh] w-full max-w-3xl px-4 py-14 sm:px-6 lg:px-8"><div className="rounded-2xl border border-slate-200 bg-white p-6 sm:p-8"><span className="grid size-12 place-items-center rounded-xl bg-blue-50 text-[#0044A1]"><UserRound className="size-6" /></span><h1 className="mt-5 text-3xl font-extrabold text-[#001B50]">{user.displayName}</h1><p className="mt-2 text-sm text-slate-500">{user.email}</p><div className="mt-7 flex flex-col gap-3 sm:flex-row"><Link href="/favorites" className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg bg-[#0044A1] px-5 text-sm font-bold text-white"><Heart className="size-4" />Saved properties</Link><a href={chatGPTSignOutPath("/")} className="inline-flex min-h-12 items-center justify-center gap-2 rounded-lg border border-slate-300 bg-white px-5 text-sm font-bold text-slate-700"><LogOut className="size-4" />Sign out</a></div></div></section>; }
