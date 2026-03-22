"use client";

import { useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50/50">
      <Sidebar role="admin" onRoleSwitch={() => router.push("/visitor")} />
      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
    </div>
  );
}
