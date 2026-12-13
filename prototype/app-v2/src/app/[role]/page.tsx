import { notFound } from "next/navigation";
import { isRole } from "@/demo/accounts";
import { RolePage } from "@/components/role-page";
export default async function Page({
  params,
}: {
  params: Promise<{ role: string }>;
}) {
  const { role } = await params;
  if (!isRole(role)) notFound();
  return <RolePage role={role} screen="home" />;
}
