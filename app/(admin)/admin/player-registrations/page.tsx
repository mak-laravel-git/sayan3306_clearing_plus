import { RegistrationsReview } from "@/components/admin/registrations-review";
import { PageHeader } from "@/components/portal-ui/page-header";
import { requirePermission } from "@/lib/auth/dal";
import { getAdminRegistrations } from "@/lib/registration/api";

export default async function Page() {
  await requirePermission("registrations.review", "admin");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Platform Admin" title="Player Registrations" description="Review submitted registrations: approve, ask for changes, or reject with a full refund." />
      <RegistrationsReview rows={await getAdminRegistrations()} />
    </div>
  );
}
