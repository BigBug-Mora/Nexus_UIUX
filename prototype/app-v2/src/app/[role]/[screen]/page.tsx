import { notFound } from "next/navigation";
import { isRole } from "@/demo/accounts";
import { RolePage } from "@/components/role-page";
import { screens } from "@/demo/routes";
export default async function Page({
  params,
  searchParams,
}: {
  params: Promise<{ role: string; screen: string }>;
  searchParams: Promise<{ id?: string }>;
}) {
  const { role, screen } = await params;
  if (!isRole(role) || !screens[role].includes(screen)) notFound();
  const { id } = await searchParams;
  return <RolePage role={role} screen={screen} listingId={id} />;
}
