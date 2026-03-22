"use client";

import { useRouter } from "next/navigation";
import Sidebar from "@/components/layout/Sidebar";

export default function VisitorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const router = useRouter();

  return (
    <div className="flex h-screen overflow-hidden bg-slate-50/50">
      <Sidebar role="visitor" onRoleSwitch={() => router.push("/admin")} />
      <div className="flex-1 flex flex-col overflow-hidden">{children}</div>
    </div>
  );
}
