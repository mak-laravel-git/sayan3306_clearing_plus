import { GuardiansReview } from "@/components/admin/guardians-review";
import { PageHeader } from "@/components/portal-ui/page-header";
import { adminGuardian, adminGuardians } from "@/lib/account/api";
import { requirePermission } from "@/lib/auth/dal";

export default async function Page({ searchParams }: { searchParams: Promise<{ id?: string; status?: string }> }) {
  await requirePermission("guardians.review", "admin");
  const { id, status } = await searchParams;

  const [rows, detail] = await Promise.all([
    adminGuardians(status && /^[a-z_]+$/.test(status) ? status : undefined),
    id && /^\d+$/.test(id) ? adminGuardian(Number(id)).catch(() => null) : Promise.resolve(null),
  ]);

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Platform Admin"
        title="Guardian verification"
        description="A guardian's consent counts only after you verify them: photo ID, proof of the relationship, phone number and email. Verification can be taken back at any time."
      />
      <GuardiansReview rows={rows} detail={detail} status={status ?? "pending_review"} />
    </div>
  );
}
