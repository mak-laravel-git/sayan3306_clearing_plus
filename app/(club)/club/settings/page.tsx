import { PageHeader } from "@/components/portal-ui/page-header"
import { Panel } from "@/components/portal-ui/panel"
import { PreviewBadge } from "@/components/portal-ui/preview-badge"
import { Switch } from "@/components/ui/switch"
import { requirePortal } from "@/lib/auth/dal"
import { previewSettings } from "@/lib/preview/club"

export default async function ClubSettingsPage() {
  await requirePortal("club")

  return (
    <div className="flex flex-col gap-6">
      <PageHeader eyebrow="Club" title="Settings" description="Club workspace preferences." actions={<PreviewBadge />} />

      <Panel title="Notifications & visibility" flush>
        <ul className="divide-y divide-slate-200/80">
          {previewSettings.map((setting) => (
            <li key={setting.label} className="flex items-center justify-between gap-4 px-6 py-4">
              <div>
                <p className="font-medium text-slate-900">{setting.label}</p>
                <p className="text-sm text-muted-foreground">{setting.description}</p>
              </div>
              <Switch defaultChecked={setting.enabled} aria-label={setting.label} />
            </li>
          ))}
        </ul>
      </Panel>
    </div>
  )
}
