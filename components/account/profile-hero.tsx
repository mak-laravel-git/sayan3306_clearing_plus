"use client";

import { BadgeCheck, Camera, CalendarDays, ImageIcon, MailWarning, ShieldAlert, ShieldCheck, Trash2 } from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";

import { BannerDialog } from "@/components/account/banner-dialog";
import { bannerClass } from "@/components/account/banner-presets";
import { AvatarCropDialog } from "@/components/admin/profile/avatar-crop-dialog";
import { Avatar, AvatarFallback, AvatarImage } from "@/components/ui/avatar";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { deleteAvatarClient } from "@/lib/auth/avatar-upload";
import { roleLabel } from "@/lib/nav/role-labels";
import type { User } from "@/types/auth";

const SOURCE_LIMIT = 8 * 1024 * 1024;

const initials = (name: string) =>
  name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0]?.toUpperCase())
    .join("");

const memberSince = (value: string | null | undefined) =>
  value ? new Intl.DateTimeFormat("en-GB", { month: "long", year: "numeric" }).format(new Date(value)) : null;

/** Who this is at a glance: photo, name, role and the checks that matter (email, two-factor, account state). */
export function ProfileHero({ user, extraBadges }: { user: User; extraBadges?: React.ReactNode }) {
  const router = useRouter();
  const fileRef = useRef<HTMLInputElement>(null);
  const [cropFile, setCropFile] = useState<File | null>(null);
  const [removing, startRemove] = useTransition();
  const [bannerOpen, setBannerOpen] = useState(false);
  const bannerUrl = user.banner?.url ?? null;
  const since = memberSince(user.created_at);
  const verified = Boolean(user.email_verified_at);

  function onPick(file: File | undefined) {
    if (!file) return;
    if (!file.type.startsWith("image/")) return void toast.error("Choose an image file.");
    if (file.size > SOURCE_LIMIT) return void toast.error("Keep the original image under 8 MB.");
    setCropFile(file);
  }

  function removePhoto() {
    startRemove(async () => {
      try {
        toast.success(await deleteAvatarClient());
        router.refresh();
      } catch (error) {
        toast.error(error instanceof Error ? error.message : "Unable to remove the photo.");
      }
    });
  }

  return (
    <section className="overflow-hidden rounded-2xl border border-border bg-card shadow-xs">
      <div className={`relative h-28 sm:h-36 ${bannerUrl ? "bg-muted" : bannerClass(user.banner?.preset)}`}>
        {bannerUrl ? (
          // eslint-disable-next-line @next/next/no-img-element -- a user's own upload, already sized by the API
          <img src={bannerUrl} alt="" className="absolute inset-0 size-full object-cover" />
        ) : (
          <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_85%_0%,rgba(255,255,255,0.18),transparent_55%)]" aria-hidden />
        )}
        <Button type="button" size="sm" variant="secondary" className="absolute top-3 right-3 bg-white/90 text-foreground backdrop-blur hover:bg-white" onClick={() => setBannerOpen(true)}>
          <ImageIcon data-icon="inline-start" aria-hidden /> Edit banner
        </Button>
      </div>

      <div className="flex flex-col gap-5 px-5 pb-6 sm:flex-row sm:items-end sm:gap-6 sm:px-8">
        <div className="relative -mt-12 w-fit sm:-mt-14">
          <Avatar className="size-24 ring-4 ring-card sm:size-28 data-[size=lg]:size-24 sm:data-[size=lg]:size-28">
            {user.avatar ? <AvatarImage src={user.avatar} alt={`Photo of ${user.name}`} /> : null}
            <AvatarFallback className="bg-primary/10 text-2xl font-semibold text-primary">{initials(user.name)}</AvatarFallback>
          </Avatar>
          <button
            type="button"
            onClick={() => fileRef.current?.click()}
            disabled={removing}
            aria-label={user.avatar ? "Change profile photo" : "Add a profile photo"}
            className="absolute right-0 bottom-0 flex size-9 items-center justify-center rounded-full border border-border bg-background shadow-sm outline-none transition hover:bg-muted focus-visible:ring-3 focus-visible:ring-ring/50 disabled:opacity-50"
          >
            <Camera className="size-4" aria-hidden />
          </button>
          <input
            ref={fileRef}
            type="file"
            accept="image/*"
            className="sr-only"
            tabIndex={-1}
            onChange={(event) => {
              onPick(event.target.files?.[0]);
              event.target.value = "";
            }}
          />
        </div>

        <div className="min-w-0 flex-1 sm:pb-1">
          <div className="flex flex-wrap items-center gap-2">
            <h2 className="font-display text-2xl font-semibold tracking-tight">{user.name}</h2>
            {roleLabel(user.role) ? <Badge variant="soft">{roleLabel(user.role)}</Badge> : null}
          </div>
          <p className="mt-0.5 truncate text-sm text-muted-foreground">{user.email}</p>

          <div className="mt-3 flex flex-wrap items-center gap-2">
            {verified ? (
              <Badge variant="success">
                <BadgeCheck data-icon="inline-start" aria-hidden /> Email verified
              </Badge>
            ) : (
              <Badge variant="warning">
                <MailWarning data-icon="inline-start" aria-hidden /> Email not verified
              </Badge>
            )}
            {user.two_factor_enabled ? (
              <Badge variant="success">
                <ShieldCheck data-icon="inline-start" aria-hidden /> Two-factor on
              </Badge>
            ) : (
              <Badge variant="neutral">
                <ShieldAlert data-icon="inline-start" aria-hidden /> Two-factor off
              </Badge>
            )}
            {user.status === "suspended" ? <Badge variant="destructive">Suspended</Badge> : null}
            {extraBadges}
            {since ? (
              <span className="inline-flex items-center gap-1.5 text-xs text-muted-foreground">
                <CalendarDays className="size-3.5" aria-hidden /> Member since {since}
              </span>
            ) : null}
          </div>
        </div>

        <div className="flex shrink-0 gap-2 sm:pb-1">
          <Button type="button" variant="outline" size="sm" disabled={removing} onClick={() => fileRef.current?.click()}>
            <Camera data-icon="inline-start" aria-hidden />
            {user.avatar ? "Change photo" : "Add photo"}
          </Button>
          {user.avatar ? (
            <Button type="button" variant="ghost" size="sm" disabled={removing} onClick={removePhoto}>
              <Trash2 data-icon="inline-start" aria-hidden />
              {removing ? "Removing…" : "Remove"}
            </Button>
          ) : null}
        </div>
      </div>

      {bannerOpen ? <BannerDialog user={user} onClose={() => setBannerOpen(false)} /> : null}
      {cropFile ? (
        <AvatarCropDialog
          key={`${cropFile.name}-${cropFile.size}-${cropFile.lastModified}`}
          file={cropFile}
          onClose={() => setCropFile(null)}
          onUploaded={() => router.refresh()}
        />
      ) : null}
    </section>
  );
}
