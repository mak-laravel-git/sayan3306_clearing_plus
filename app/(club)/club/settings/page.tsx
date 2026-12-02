import { PageHeader } from "@/components/portal-ui/page-header";
import { Panel } from "@/components/portal-ui/panel";
import { PreviewBadge } from "@/components/portal-ui/preview-badge";
import { Switch } from "@/components/ui/switch";
import { requirePermission } from "@/lib/auth/dal";
import { previewSettings } from "@/lib/preview/club";

export default async function ClubSettingsPage() {
  await requirePermission("club.profile.update", "club");

  return (
    <div className="flex flex-col gap-6">
      <PageHeader
        eyebrow="Club"
        title="Settings"
        description="Club workspace preferences. Security settings are managed per Club Admin / Club User account."
        actions={<PreviewBadge />}
      />

      <Panel title="Notifications & visibility" flush>
        <ul className="divide-y divide-slate-200/80">
          {previewSettings.map((setting) => (
            <li
              key={setting.label}
              className="flex items-center justify-between gap-4 px-6 py-4"
            >
              <div>
                <p className="font-medium text-slate-900">{setting.label}</p>
                <p className="text-sm text-muted-foreground">
                  {setting.description}
                </p>
              </div>
              <Switch
                defaultChecked={setting.enabled}
                aria-label={setting.label}
              />
            </li>
          ))}
        </ul>
      </Panel>

      <Panel
        title="Security"
        description="Two-factor authentication is required for every Club Admin and Club User."
      >
        <p className="text-sm leading-6 text-muted-foreground">
          Each person turns on 2FA from their own account after accepting the
          invite. Club Admins can see 2FA status on the Team page; they cannot
          disable another user&apos;s 2FA.
        </p>
      </Panel>
    </div>
  );
}
