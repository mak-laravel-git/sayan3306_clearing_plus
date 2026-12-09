import { GrassrootsScreen } from "@/components/admin/grassroots-screen";
import { getGrassrootsClubs, getGrassrootsNominations } from "@/lib/admin/grassroots";
import { requirePermission } from "@/lib/auth/dal";

export default async function Page() {
  await requirePermission("registrations.review", "admin");

  const [clubs, nominations] = await Promise.all([getGrassrootsClubs(), getGrassrootsNominations()]);

  return <GrassrootsScreen clubs={clubs} nominations={nominations} />;
}
