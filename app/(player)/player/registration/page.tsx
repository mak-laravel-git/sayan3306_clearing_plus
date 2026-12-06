import { RegistrationWizard } from "@/components/player/registration-wizard";
import { requirePortal } from "@/lib/auth/dal";
import { getRegistration } from "@/lib/registration/api";

export default async function Page() {
  await requirePortal("player");

  return <RegistrationWizard registration={await getRegistration()} />;
}
