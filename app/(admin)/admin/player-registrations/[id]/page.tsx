import { notFound } from "next/navigation";

import { RegistrationDetail } from "@/components/admin/registration-detail";
import { requirePermission } from "@/lib/auth/dal";
import { getAdminRegistration } from "@/lib/registration/api";

export default async function Page({ params }: { params: Promise<{ id: string }> }) {
  await requirePermission("registrations.review", "admin");

  const { id } = await params;
  if (!/^\d+$/.test(id)) notFound();

  return <RegistrationDetail registration={await getAdminRegistration(Number(id))} />;
}
