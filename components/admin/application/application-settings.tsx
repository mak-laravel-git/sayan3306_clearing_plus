"use client";

import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import { toast } from "sonner";

import {
  saveGeneralAction,
  saveSmtpAction,
} from "@/app/(admin)/admin/application/actions";
import { MediaChoiceField } from "@/components/media/media-choice";
import { Panel } from "@/components/portal-ui/panel";
import { previewToast } from "@/components/portal-ui/preview-toast";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import {
  Field,
  FieldDescription,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Switch } from "@/components/ui/switch";
import type { AdminSettings, SmtpEncryption } from "@/lib/settings/admin";
import type { LogoDisplayMode } from "@/lib/settings/public";

const sections = {
  general: {
    title: "General",
    description: "Name, tagline, logo display, favicon, and who can register.",
  },
  smtp: {
    title: "SMTP",
    description:
      "Mail sent by the app. Empty settings keep the server environment.",
  },
  seo: {
    title: "SEO",
    description:
      "Titles, descriptions and social cards for every public page, plus the sitemap and robots.txt.",
  },
  "seo-health": {
    title: "SEO health",
    description:
      "A real scan of the rendered pages: meta tags, headings, links, images and speed.",
  },
  "seo-traffic": {
    title: "Site traffic & crawler activity",
    description:
      "Visits, search-engine referrals, crawler requests and real-user speed, counted by this site itself.",
  },
  backup: {
    title: "Database backup",
    description:
      "A database backup every night, kept for 14 days. Back up, restore, or download on demand.",
  },
  audit: {
    title: "Audit",
    description:
      "Every sign-in, security change, record edit, settings change, upload and backup across the site.",
  },
} as const;

export type ApplicationSection = keyof typeof sections;

const RETENTION_PRESETS = [
  { days: 30, label: "1 month" },
  { days: 90, label: "3 months" },
  { days: 180, label: "6 months" },
  { days: 365, label: "1 year" },
  { days: 730, label: "2 years" },
];

export function ApplicationSectionHeader({
  section,
  children,
}: {
  section: ApplicationSection;
  children?: ReactNode;
}) {
  const copy = sections[section];

  return (
    <div className="flex flex-wrap items-end justify-between gap-4">
      <div>
        <p className="text-sm text-muted-foreground">Application settings</p>
        <h2 className="mt-1 font-heading text-3xl font-semibold tracking-tight">
          {copy.title}
        </h2>
        <p className="mt-2 text-sm text-muted-foreground">{copy.description}</p>
      </div>
      {children}
    </div>
  );
}

export function ApplicationSettingsScreen({
  initial,
  section,
}: {
  initial: AdminSettings;
  section: ApplicationSection;
}) {
  const [settings, setSettings] = useState(initial);

  return (
    <div className="flex flex-col gap-6">
      <ApplicationSectionHeader section={section} />

      {section === "general" ? (
        <>
          <GeneralForm settings={settings} onSaved={setSettings} />
          <PlatformFeeSamplesPanel />
        </>
      ) : null}
      {section === "smtp" ? (
        <SmtpForm settings={settings} onSaved={setSettings} />
      ) : null}
    </div>
  );
}

function PlatformFeeSamplesPanel() {
  const [registrationFee, setRegistrationFee] = useState("100");
  const [claimFee, setClaimFee] = useState("100");
  const [foundingDeadline, setFoundingDeadline] = useState("2027-01-28");
  const [claimCredit, setClaimCredit] = useState("100");

  return (
    <Panel
      title="Platform fee samples"
      description="Illustrative values for registration admin fee, Claim fee and Founding credits. Save is preview-only."
    >
      <form
        className="grid gap-4 sm:grid-cols-2"
        onSubmit={(event) => {
          event.preventDefault();
          previewToast("Platform fee samples saved (preview)");
        }}
      >
        <div className="space-y-2">
          <Label htmlFor="fee-registration">
            Annual Player Registration Admin Fee (£)
          </Label>
          <Input
            id="fee-registration"
            value={registrationFee}
            onChange={(event) => setRegistrationFee(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="fee-claim">Claim fee (£)</Label>
          <Input
            id="fee-claim"
            value={claimFee}
            onChange={(event) => setClaimFee(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="fee-claim-credit">Founding Claim credit (£)</Label>
          <Input
            id="fee-claim-credit"
            value={claimCredit}
            onChange={(event) => setClaimCredit(event.target.value)}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="fee-deadline">Founding activate-by date</Label>
          <Input
            id="fee-deadline"
            type="date"
            value={foundingDeadline}
            onChange={(event) => setFoundingDeadline(event.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <Button type="submit">Save samples</Button>
        </div>
      </form>
    </Panel>
  );
}

function GeneralForm({
  settings,
  onSaved,
}: {
  settings: AdminSettings;
  onSaved: (settings: AdminSettings) => void;
}) {
  const general = settings.general;
  const [name, setName] = useState(general.name);
  const [shortName, setShortName] = useState(general.short_name);
  const [tagline, setTagline] = useState(general.tagline ?? "");
  const [logoDisplayMode, setLogoDisplayMode] = useState<LogoDisplayMode>(
    general.logo_display_mode ?? "logo_text",
  );
  const [registration, setRegistration] = useState(
    general.registration_enabled,
  );
  const [apiDocs, setApiDocs] = useState(general.api_docs_enabled ?? true);
  const [apiDocsAdmin, setApiDocsAdmin] = useState(
    general.api_docs_admin_enabled ?? false,
  );
  const [logoUrl, setLogoUrl] = useState(general.logo_url);
  const [faviconUrl, setFaviconUrl] = useState(general.favicon_url);
  const [retention, setRetention] = useState(
    String(general.audit_retention_days ?? 180),
  );
  const [pending, startTransition] = useTransition();
  const retentionOptions = RETENTION_PRESETS.some(
    (preset) => String(preset.days) === retention,
  )
    ? RETENTION_PRESETS
    : [
        ...RETENTION_PRESETS,
        { days: Number(retention), label: `${retention} days` },
      ].sort((a, b) => a.days - b.days);

  function onSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    startTransition(async () => {
      const result = await saveGeneralAction({
        name,
        short_name: shortName,
        tagline: tagline.trim() === "" ? null : tagline.trim(),
        logo_display_mode: logoDisplayMode,
        registration_enabled: registration,
        api_docs_enabled: apiDocs,
        api_docs_admin_enabled: apiDocsAdmin,
        logo_url: logoUrl,
        favicon_url: faviconUrl,
        audit_retention_days: Number(retention),
      });
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      onSaved(result.settings);
      setTagline(result.settings.general.tagline ?? "");
      setLogoDisplayMode(
        result.settings.general.logo_display_mode ?? "logo_text",
      );
      setLogoUrl(result.settings.general.logo_url);
      setFaviconUrl(result.settings.general.favicon_url);
      toast.success(result.message);
    });
  }

  return (
    <form
      onSubmit={onSubmit}
      className="flex flex-col gap-6 rounded-xl border border-border/70 bg-card/70 p-6"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="app-name">Application name</Label>
          <Input
            id="app-name"
            value={name}
            onChange={(event) => setName(event.target.value)}
            maxLength={120}
          />
        </div>
        <div className="space-y-2">
          <Label htmlFor="app-short-name">Short name</Label>
          <Input
            id="app-short-name"
            value={shortName}
            onChange={(event) => setShortName(event.target.value)}
            maxLength={40}
          />
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="space-y-2">
          <Label htmlFor="app-tagline">Tagline</Label>
          <Input
            id="app-tagline"
            value={tagline}
            onChange={(event) => setTagline(event.target.value)}
            maxLength={160}
            placeholder="Short line under the site name"
          />
          <p className="text-xs text-muted-foreground">
            Shown under the site name in the header and footer. Leave blank to
            hide it.
          </p>
        </div>
        <div className="space-y-2">
          <Label htmlFor="logo-display-mode">Logo display</Label>
          <Select
            value={logoDisplayMode}
            onValueChange={(value) =>
              setLogoDisplayMode(value as LogoDisplayMode)
            }
            disabled={pending}
          >
            <SelectTrigger id="logo-display-mode" className="w-full">
              <SelectValue />
            </SelectTrigger>
            <SelectContent>
              <SelectItem value="logo">Only logo</SelectItem>
              <SelectItem value="logo_text">Logo with text</SelectItem>
              <SelectItem value="text">Only text</SelectItem>
            </SelectContent>
          </Select>
          <p className="text-xs text-muted-foreground">
            Default is logo with text: mark on the left, site name and tagline
            on the right.
          </p>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <MediaChoiceField
          label="Logo"
          url={logoUrl}
          accept={["image"]}
          disabled={pending}
          onChange={setLogoUrl}
        />
        <MediaChoiceField
          label="Favicon"
          url={faviconUrl}
          accept={["image"]}
          disabled={pending}
          onChange={setFaviconUrl}
        />
      </div>

      <div className="flex items-start justify-between gap-4 rounded-xl border border-border/70 p-4">
        <div>
          <p className="text-sm font-medium">Public registration</p>
          <p className="mt-1 text-sm text-muted-foreground">
            When this is off, the register page and the sign-up link are hidden.
          </p>
        </div>
        <Switch
          checked={registration}
          onCheckedChange={setRegistration}
          aria-label="Public registration"
        />
      </div>

      <div className="flex items-start justify-between gap-4 rounded-xl border border-border/70 p-4">
        <div>
          <p className="text-sm font-medium">Public API documentation</p>
          <p className="mt-1 text-sm text-muted-foreground">
            Swagger documentation at{" "}
            <code className="rounded bg-muted px-1">/api/doc</code> on the API
            domain, open to anyone with the link. When this is off, the page
            answers 404. This setting is shared by both sites.
          </p>
        </div>
        <Switch
          checked={apiDocs}
          onCheckedChange={setApiDocs}
          aria-label="Public API documentation"
        />
      </div>

      <div className="flex items-start justify-between gap-4 rounded-xl border border-border/70 p-4">
        <div>
          <p className="text-sm font-medium">Admin API documentation</p>
          <p className="mt-1 text-sm text-muted-foreground">
            The back-office part of the documentation, shown next to the client
            documentation on the same page. It lists every admin call, so it is
            off by default and also needs the public documentation to be on.
          </p>
        </div>
        <Switch
          checked={apiDocsAdmin}
          onCheckedChange={setApiDocsAdmin}
          disabled={!apiDocs}
          aria-label="Admin API documentation"
        />
      </div>

      <div className="flex flex-col gap-4 rounded-xl border border-border/70 p-4 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <Label htmlFor="audit-retention" className="text-sm font-medium">
            Audit log retention
          </Label>
          <p className="mt-1 text-sm text-muted-foreground">
            Older audit entries are deleted every night. Between 1 month and 2
            years.
          </p>
        </div>
        <Select
          value={retention}
          onValueChange={setRetention}
          disabled={pending}
        >
          <SelectTrigger id="audit-retention" className="w-full sm:w-44">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {retentionOptions.map((option) => (
              <SelectItem key={option.days} value={String(option.days)}>
                {option.label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>

      <Button type="submit" disabled={pending} className="self-start">
        {pending ? "Saving…" : "Save general"}
      </Button>
    </form>
  );
}

function SmtpForm({
  settings,
  onSaved,
}: {
  settings: AdminSettings;
  onSaved: (settings: AdminSettings) => void;
}) {
  const smtp = settings.smtp;
  const [enabled, setEnabled] = useState(smtp.enabled);
  const [host, setHost] = useState(smtp.host);
  const [port, setPort] = useState(String(smtp.port || 587));
  const [encryption, setEncryption] = useState<SmtpEncryption>(smtp.encryption);
  const [username, setUsername] = useState(smtp.username);
  const [password, setPassword] = useState("");
  const [fromAddress, setFromAddress] = useState(smtp.from_address);
  const [fromName, setFromName] = useState(smtp.from_name);
  const [pending, startTransition] = useTransition();

  function onSubmit(event: FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      const result = await saveSmtpAction({
        enabled,
        host,
        port: Number(port) || 587,
        encryption,
        username,
        password,
        from_address: fromAddress,
        from_name: fromName,
      });
      if (!result.ok) {
        toast.error(result.message);
        return;
      }
      onSaved(result.settings);
      setPassword("");
      toast.success(result.message);
    });
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-6">
      <Panel
        title="Delivery"
        description="Choose whether the app sends mail through its own server settings or the server environment."
        action={
          <Badge variant={enabled ? "success" : "neutral"}>
            {enabled ? "Database SMTP" : "Server environment"}
          </Badge>
        }
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-sm font-medium">Use database SMTP</p>
            <p className="mt-1 text-sm text-muted-foreground">
              Off means outgoing mail keeps the server environment. On replaces
              it for the next message.
            </p>
          </div>
          <Switch
            checked={enabled}
            onCheckedChange={setEnabled}
            aria-label="Enable SMTP"
          />
        </div>
      </Panel>

      <Panel
        title="Mail server"
        description="Where messages are handed over. Your provider shows these values."
      >
        <FieldGroup className="grid gap-4 sm:grid-cols-2">
          <Field className="sm:col-span-2">
            <FieldLabel htmlFor="smtp-host">Host</FieldLabel>
            <Input
              id="smtp-host"
              placeholder="smtp.example.com"
              value={host}
              onChange={(event) => setHost(event.target.value)}
              required={enabled}
              disabled={!enabled}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="smtp-port">Port</FieldLabel>
            <Input
              id="smtp-port"
              inputMode="numeric"
              value={port}
              onChange={(event) => setPort(event.target.value)}
              required={enabled}
              disabled={!enabled}
            />
            <FieldDescription>587 for STARTTLS, 465 for SSL.</FieldDescription>
          </Field>
          <Field>
            <FieldLabel htmlFor="smtp-encryption">Encryption</FieldLabel>
            <Select
              value={encryption}
              onValueChange={(value) => setEncryption(value as SmtpEncryption)}
              disabled={!enabled}
            >
              <SelectTrigger id="smtp-encryption">
                <SelectValue />
              </SelectTrigger>
              <SelectContent>
                <SelectItem value="tls">TLS (STARTTLS)</SelectItem>
                <SelectItem value="ssl">SSL</SelectItem>
                <SelectItem value="none">None</SelectItem>
              </SelectContent>
            </Select>
          </Field>
          <Field>
            <FieldLabel htmlFor="smtp-username">Username</FieldLabel>
            <Input
              id="smtp-username"
              autoComplete="off"
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              disabled={!enabled}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="smtp-password">Password</FieldLabel>
            <Input
              id="smtp-password"
              type="password"
              autoComplete="new-password"
              placeholder="Leave empty to keep the saved password"
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              disabled={!enabled}
            />
          </Field>
        </FieldGroup>
      </Panel>

      <Panel
        title="Sender"
        description="The name and address people see on every email."
      >
        <FieldGroup className="grid gap-4 sm:grid-cols-2">
          <Field>
            <FieldLabel htmlFor="smtp-from-name">From name</FieldLabel>
            <Input
              id="smtp-from-name"
              placeholder="Clearing+"
              value={fromName}
              onChange={(event) => setFromName(event.target.value)}
              disabled={!enabled}
            />
          </Field>
          <Field>
            <FieldLabel htmlFor="smtp-from">From address</FieldLabel>
            <Input
              id="smtp-from"
              type="email"
              placeholder="no-reply@clearingplus.example"
              value={fromAddress}
              onChange={(event) => setFromAddress(event.target.value)}
              disabled={!enabled}
            />
          </Field>
        </FieldGroup>
      </Panel>

      <div className="flex items-center gap-3">
        <Button type="submit" disabled={pending}>
          {pending ? "Saving…" : "Save mail"}
        </Button>
        <Button
          type="button"
          variant="outline"
          onClick={() =>
            toast("Preview", {
              description:
                "Test emails will be available once the mail server is connected.",
            })
          }
        >
          Send test email
        </Button>
      </div>
    </form>
  );
}
