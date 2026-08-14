import { AdminPropertyForm } from "@/components/admin/admin-property-form";

export default function NewPropertyPage() { return <div><p className="text-xs font-extrabold uppercase tracking-[0.18em] text-[#0044A1]">Property management</p><h1 className="mt-2 text-3xl font-extrabold text-[#001B50]">Create a property</h1><p className="mt-2 max-w-2xl text-sm leading-6 text-slate-500">Start as a draft, complete the verified details, attach media, then publish when the record is ready.</p><div className="mt-8"><AdminPropertyForm /></div></div>; }
