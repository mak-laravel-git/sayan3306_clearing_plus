"use client";

import { Camera, Trash2, UserRound } from "lucide-react";
import { useRouter } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import Cropper, { type Area } from "react-easy-crop";
import axios from "axios";
import { toast } from "sonner";

import { Panel } from "@/components/portal-ui/panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Dialog, DialogContent, DialogDescription, DialogFooter, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { cropToSquareImage } from "@/lib/avatar-crop";
import type { RegistrationView } from "@/lib/registration/api";

const SOURCE_LIMIT = 8 * 1024 * 1024;

const messageOf = (error: unknown, fallback: string) =>
  axios.isAxiosError(error) ? ((error.response?.data as { message?: string } | undefined)?.message ?? fallback) : fallback;

/**
 * The head-and-shoulders photo of a registration. It is a private paper a reviewer looks at; the profile
 * picture on the account is a separate, public one, so changing one never changes the other.
 */
export function RegistrationPhotoStep({ registration }: { registration: RegistrationView }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [file, setFile] = useState<File | null>(null);
  const [busy, setBusy] = useState(false);
  const [stamp, setStamp] = useState(0);
  const uploaded = registration.photo.uploaded;

  async function run(task: () => Promise<unknown>, done: string, fallback: string) {
    setBusy(true);
    try {
      await task();
      toast.success(done);
      setStamp(Date.now());
      router.refresh();
      return true;
    } catch (error) {
      toast.error(messageOf(error, fallback));
      return false;
    } finally {
      setBusy(false);
    }
  }

  function pick(next: File | undefined) {
    if (!next) return;
    if (!next.type.startsWith("image/")) return void toast.error("Choose an image file.");
    if (next.size > SOURCE_LIMIT) return void toast.error("Keep the original image under 8 MB.");
    setFile(next);
  }

  return (
    <Panel title="Head-and-shoulders photo" action={<Badge variant={uploaded ? "success" : "warning"}>{uploaded ? "Done" : "To do"}</Badge>}>
      <div className="flex flex-col gap-5 sm:flex-row sm:items-start">
        <div className="flex size-36 shrink-0 items-center justify-center overflow-hidden rounded-2xl border border-border bg-muted">
          {uploaded ? (
            // eslint-disable-next-line @next/next/no-img-element -- a private image served through the BFF
            <img src={`/api/registration/photo?v=${stamp}`} alt="Your registration photo" className="size-full object-cover" />
          ) : (
            <UserRound className="size-12 text-muted-foreground/50" aria-hidden />
          )}
        </div>

        <div className="min-w-0">
          <p className="max-w-xl text-sm text-muted-foreground">
            Add a clear photo of your head and shoulders, facing the camera, in good light and without a hat or sunglasses. The team checks it
            as part of your registration, and clubs only see it after you are approved.
          </p>
          <p className="mt-2 max-w-xl text-sm text-muted-foreground">This is separate from your profile picture, so you can still change that whenever you like.</p>

          <div className="mt-4 flex flex-wrap gap-2">
            {registration.editable ? (
              <Button type="button" disabled={busy} onClick={() => fileRef.current?.click()}>
                <Camera data-icon="inline-start" aria-hidden /> {uploaded ? "Replace photo" : "Add photo"}
              </Button>
            ) : null}
            {uploaded && registration.editable ? (
              <Button type="button" variant="ghost" disabled={busy} onClick={() => void run(() => axios.delete("/api/registration/photo"), "Photo removed.", "Unable to remove the photo.")}>
                <Trash2 data-icon="inline-start" aria-hidden /> Remove
              </Button>
            ) : null}
            {uploaded && registration.live ? (
              <Button type="button" variant="outline" disabled={busy} onClick={() => void run(() => axios.post("/api/registration/photo/avatar"), "Profile picture updated.", "Unable to update the profile picture.")}>
                Use as my profile picture
              </Button>
            ) : null}
          </div>
          {!registration.editable ? <p className="mt-3 text-xs text-muted-foreground">Your registration is with the team, so the photo cannot change right now.</p> : null}
          <input ref={fileRef} type="file" accept="image/jpeg,image/png,image/webp" className="sr-only" tabIndex={-1} onChange={(event) => { pick(event.target.files?.[0]); event.target.value = ""; }} />
        </div>
      </div>

      {file ? (
        <PhotoCropDialog
          file={file}
          busy={busy}
          onClose={() => setFile(null)}
          onSave={async (blob) => {
            const body = new FormData();
            body.append("photo", blob, "photo.png");
            if (await run(() => axios.post("/api/registration/photo", body), "Photo saved.", "Unable to save the photo.")) setFile(null);
          }}
        />
      ) : null}
    </Panel>
  );
}

function PhotoCropDialog({ file, busy, onClose, onSave }: { file: File; busy: boolean; onClose: () => void; onSave: (blob: Blob) => Promise<void> }) {
  const [url, setUrl] = useState<string | null>(null);
  const [crop, setCrop] = useState({ x: 0, y: 0 });
  const [zoom, setZoom] = useState(1);
  const [area, setArea] = useState<Area | null>(null);

  useEffect(() => {
    const next = URL.createObjectURL(file);
    // eslint-disable-next-line react-hooks/set-state-in-effect -- the URL must be created where it is revoked
    setUrl(next);
    return () => URL.revokeObjectURL(next);
  }, [file]);

  return (
    <Dialog open onOpenChange={(open) => !open && !busy && onClose()}>
      <DialogContent className="sm:max-w-md">
        <DialogHeader>
          <DialogTitle>Position your photo</DialogTitle>
          <DialogDescription>Keep your face centred, with your shoulders in the frame.</DialogDescription>
        </DialogHeader>
        <div className="relative h-72 overflow-hidden rounded-xl bg-muted">
          <Cropper image={url ?? undefined} crop={crop} zoom={zoom} aspect={1} showGrid={false} onCropChange={setCrop} onZoomChange={setZoom} onCropComplete={(_, pixels) => setArea(pixels)} style={{}} classes={{}} />
        </div>
        <label className="grid gap-2 text-xs text-muted-foreground">
          Zoom
          <input type="range" min={1} max={3} step={0.01} value={zoom} disabled={busy} onChange={(event) => setZoom(Number(event.target.value))} className="w-full accent-foreground" aria-label="Zoom" />
        </label>
        <DialogFooter>
          <Button type="button" variant="outline" disabled={busy} onClick={onClose}>Cancel</Button>
          <Button type="button" disabled={busy || !area || !url} onClick={() => void cropToSquareImage(url!, area!, 800).then(onSave).catch((error) => toast.error(error instanceof Error ? error.message : "Unable to crop."))}>
            {busy ? "Saving…" : "Save photo"}
          </Button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
