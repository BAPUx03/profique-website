import type { Metadata } from "next";
import { AdminPanel } from "@/components/admin/AdminPanel";

export const metadata: Metadata = { title: "Leads", robots: { index: false, follow: false } };

export default function AdminPage() {
  return <AdminPanel />;
}
