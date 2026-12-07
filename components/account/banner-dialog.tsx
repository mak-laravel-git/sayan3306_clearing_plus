"use client";

import { Check, ImageUp, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import { toast } from "sonner";

import { BANNER_PRESETS } from "@/components/account/banner-presets";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { chooseBannerPreset, removeBannerClient, uploadBannerClient } from "@/lib/auth/banner-client";
import { cropToRectImage } from "@/lib/avatar-crop";
import { cn } from "@/lib/utils";
import type { User } from "@/types/auth";

const SOURCE_LIMIT = 8 * 1024 * 1024;
const ASPECT = 1500 / 400;

/** Choose a ready-made banner, or upload a photo and place it. */
export function BannerDialog({ user, onClose }: { user: User; onClose: () => void }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [imageUrl, setImageUrl] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);
  const [busy, setBusy] = useState(false);
  const active = user.banner?.preset ?? (user.banner?.url ? null : "midnight");

  useEffect(() => {
    if (!file) return;
    const url = URL.createObjectURL(file);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL must be created where it is revoked
    setImageUrl(url);
    return () => {
      URL.revokeObjectURL(url);
      setImageUrl(null);
    };
  }, [file]);

  async function run(task: () => Promise<void>, done: string) {
    setBusy(true);
    try {
      await task();
      toast.success(done);
      router.refresh();
      onClose();
    } catch (error) {
      toast.error(error instanceof Error ? error.message : "Something went wrong.");
    } finally {
      setBusy(false);
    }
  }

  function pick(next: File | undefined) {
    if (!next) return;
    if (!next.type.startsWith("image/")) return void toast.error("Choose an image file.");
    if (next.size > SOURCE_LIMIT) return void toast.error("Keep the original image under 8 MB.");
    setZoom(1);
    setArea(null);
    setFile(next);
  }

  return (
    <Dialog open onOpenChange={(open) => !open && !busy && onClose()}>
      <DialogContent className="sm:max-w-lg">
        <DialogHeader>
          <DialogTitle>{file ? "Position your banner" : "Profile banner"}</DialogTitle>
          <DialogDescription>{file ? "Drag and zoom until the part you want fills the banner." : "Pick a style, or upload your own photo."}</DialogDescription>
        </DialogHeader>

        {file ? (
          <>
            <div className="relative h-40 overflow-hidden rounded-xl bg-muted sm:h-44">
              <Cropper image={imageUrl ?? undefined} crop={crop} zoom={zoom} aspect={ASPECT} showGrid={false} onCropChange={setCrop} onZoomChange={setZoom} onCropComplete={(_, pixels) => setArea(pixels)} style={{}} classes={{}} />
            </div>
            <label className="grid gap-2 text-xs text-muted-foreground">
              Zoom
              <input type="range" min={1} max={3} step={0.01} value={zoom} disabled={busy} onChange={(event) => setZoom(Number(event.target.value))} className="w-full accent-foreground" aria-label="Zoom" />
            </label>
            <DialogFooter>
              <Button type="button" variant="outline" disabled={busy} onClick={() => setFile(null)}>Back</Button>
              <Button
                type="button"
                disabled={busy || !area || !imageUrl}
                onClick={() => void run(async () => uploadBannerClient(await cropToRectImage(imageUrl!, area!)), "Banner updated.")}
              >
                {busy ? "Saving…" : "Save banner"}
              </Button>
            </DialogFooter>
          </>
        ) : (
          <>
            <ul className="grid grid-cols-2 gap-3 sm:grid-cols-3">
              {BANNER_PRESETS.map((preset) => (
                <li key={preset.key}>
                  <button
                    type="button"
                    disabled={busy}
                    onClick={() => void run(() => chooseBannerPreset(preset.key), "Banner updated.")}
                    aria-pressed={active === preset.key}
                    className={cn("group relative block h-16 w-full overflow-hidden rounded-xl outline-none ring-offset-2 transition focus-visible:ring-2 focus-visible:ring-ring", preset.className, active === preset.key ? "ring-2 ring-primary" : "hover:brightness-110")}
                  >
                    <span className="absolute bottom-1.5 left-2 text-xs font-medium text-white drop-shadow">{preset.label}</span>
                    {active === preset.key ? <Check className="absolute top-1.5 right-1.5 size-4 rounded-full bg-white p-0.5 text-primary" aria-label="Current" /> : null}
                  </button>
                </li>
              ))}
            </ul>
            <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" tabIndex={-1} onChange={(event) => { pick(event.target.files?.[0]); event.target.value = ""; }} />
            <DialogFooter className="sm:justify-between">
              {user.banner?.preset || user.banner?.url ? (
                <Button type="button" variant="ghost" disabled={busy} onClick={() => void run(removeBannerClient, "Banner removed.")}>
                  <Trash2 data-icon="inline-start" aria-hidden /> Reset to default
                </Button>
              ) : <span />}
              <Button type="button" variant="outline" disabled={busy} onClick={() => fileRef.current?.click()}>
                <ImageUp data-icon="inline-start" aria-hidden /> Upload a photo
              </Button>
            </DialogFooter>
          </>
        )}
      </DialogContent>
    </Dialog>
  );
}
