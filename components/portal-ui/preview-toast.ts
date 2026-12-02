import { toast } from "sonner"

/** For buttons whose backend does not exist yet: they look right and say so when pressed. */
export function previewToast(action: string) {
  toast("Preview", { description: `${action} will work once this feature goes live.` })
}
