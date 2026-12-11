"use client";

import {
  Check,
  CircleDashed,
  FileUp,
  Hourglass,
  Lock,
  ShieldAlert,
  ShieldCheck,
  Trash2,
} from "lucide-react";
import { useRouter } from "next/navigation";
import { useRef, useState, useTransition } from "react";
import { toast } from "sonner";

import {
  deleteGuardianDocumentAction,
  saveGuardianProfileAction,
  submitGuardianAction,
  uploadGuardianDocumentAction,
} from "@/app/(guardian)/guardian/actions";
import { DateField } from "@/components/forms/date-field";
import { SelectField } from "@/components/forms/select-field";
import { formatBytes, formatDate } from "@/components/portal-ui/format";
import { Panel } from "@/components/portal-ui/panel";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Progress } from "@/components/ui/progress";
import type {
  GuardianDocumentList,
  GuardianDocumentRow,
  GuardianSetup,
} from "@/lib/account/api";

type PaperType = GuardianDocumentRow["type"];

const PAPERS: {
  type: PaperType;
  title: string;
  help: string;
  optional?: boolean;
}[] = [
  {
    type: "guardian_id",
    title: "Photo ID",
    help: "A passport, driving licence or national ID card with your photo. It must be in date and show your full name.",
  },
  {
    type: "relationship_proof",
    title: "Proof of relationship",
    help: "A document that shows how you are linked to the player: a birth certificate for a parent, or a court order, adoption certificate or parental responsibility document for another guardian.",
  },
  {
    type: "address_proof",
    title: "Proof of address",
    help: "A utility bill or bank statement from the last three months. Optional, but it makes your verification stronger.",
    optional: true,
  },
];

const ACCEPT =
  ".pdf,.jpg,.jpeg,.png,.heic,.heif,application/pdf,image/jpeg,image/png";

export function GuardianSetup({
  setup,
  documents,
}: {
  setup: GuardianSetup;
  documents: GuardianDocumentList;
}) {
  const router = useRouter();
  const [pending, startTransition] = useTransition();
  const editable = setup.editable;

  function refreshAfter(result: { ok: boolean; message: string }) {
    if (result.ok) {
      toast.success(result.message);
      router.refresh();
    } else {
      toast.error(result.message);
    }
  }

  function submit() {
    startTransition(async () => refreshAfter(await submitGuardianAction()));
  }

  return (
    <div className="flex flex-col gap-6">
      <StatusBanner setup={setup} />

      {editable ? (
        <>
          <DetailsForm setup={setup} onSaved={refreshAfter} />

          <div className="grid gap-4 lg:grid-cols-2">
            {PAPERS.map((paper) => (
              <PaperCard
                key={paper.type}
                paper={paper}
                row={
                  documents.documents.find(
                    (document) => document.type === paper.type,
                  ) ?? null
                }
                maxKb={documents.max_kilobytes}
                onDone={refreshAfter}
              />
            ))}
          </div>

          <Panel
            title="Send it for review"
            description="Our team checks your documents and details, usually within a few working days, and emails you the outcome. Your consent counts once you are verified."
          >
            <div className="flex flex-col gap-4">
              <Checklist setup={setup} />
              <div>
                <Button
                  type="button"
                  disabled={!setup.can_submit || pending}
                  onClick={submit}
                >
                  {pending
                    ? "Sending…"
                    : setup.status === "changes_requested"
                      ? "Send again for review"
                      : "Send for review"}
                </Button>
              </div>
            </div>
          </Panel>
        </>
      ) : null}
    </div>
  );
}

function StatusBanner({ setup }: { setup: GuardianSetup }) {
  const tone = {
    unverified: {
      icon: ShieldAlert,
      title: "Finish your verification",
      text: "Before your consent can let a club see your young player, our team has to verify who you are. It takes a few minutes here.",
      className: "border-amber-200 bg-amber-50 text-amber-900",
    },
    changes_requested: {
      icon: ShieldAlert,
      title: "We need a few changes",
      text:
        setup.decision_reason ??
        "Please update the items below and send it again.",
      className: "border-amber-200 bg-amber-50 text-amber-900",
    },
    pending_review: {
      icon: Hourglass,
      title: "Under review",
      text: `Sent ${formatDate(setup.submitted_at)}. We will email you the outcome. Your documents cannot be changed while we look at them.`,
      className: "border-secondary/15 bg-secondary/5 text-secondary",
    },
    verified: {
      icon: ShieldCheck,
      title: "You are verified",
      text: "Your consent now counts.",
      className: "border-emerald-200 bg-emerald-50 text-emerald-900",
    },
    rejected: {
      icon: ShieldAlert,
      title: "We could not verify you",
      text:
        setup.decision_reason ??
        "Contact the Clearing+ team if you think this is a mistake.",
      className: "border-red-200 bg-red-50 text-red-900",
    },
    revoked: {
      icon: ShieldAlert,
      title: "Your verification was removed",
      text: setup.decision_reason ?? "Contact the Clearing+ team for details.",
      className: "border-red-200 bg-red-50 text-red-900",
    },
  }[setup.status];
  const Icon = tone.icon;

  return (
    <div
      role="status"
      className={`flex items-start gap-3 rounded-xl border p-4 ${tone.className}`}
    >
      <Icon className="mt-0.5 size-5 shrink-0" aria-hidden />
      <div>
        <p className="text-sm font-semibold">{tone.title}</p>
        <p className="mt-1 text-sm">{tone.text}</p>
      </div>
    </div>
  );
}

const STEP_TEXT: Record<string, string> = {
  email: "Your email address is verified",
  details: "Your details are saved",
  id: "Photo ID uploaded",
  relationship_proof: "Proof of relationship uploaded",
  address_proof:
    "Proof of address uploaded (optional, makes verification stronger)",
};

function Checklist({ setup }: { setup: GuardianSetup }) {
  const steps = Object.values(setup.steps).filter((step) => step.required);
  const done = steps.filter((step) => step.done).length;
  return (
    <div className="flex flex-col gap-3">
      <div>
        <div className="mb-1.5 flex justify-between text-xs font-medium text-muted-foreground">
          <span>Verification progress</span>
          <span>
            {done} of {steps.length} required steps
          </span>
        </div>
        <Progress
          value={steps.length ? Math.round((done / steps.length) * 100) : 0}
        />
      </div>
      <ul className="flex flex-col gap-2">
        {Object.entries(setup.steps).map(([key, step]) => (
          <li key={key} className="flex items-center gap-2 text-sm">
            {step.done ? (
              <Check className="size-4 text-emerald-600" aria-hidden />
            ) : (
              <CircleDashed
                className="size-4 text-muted-foreground"
                aria-hidden
              />
            )}
            <span
              className={
                step.done ? "text-foreground" : "text-muted-foreground"
              }
            >
              {STEP_TEXT[key]}
            </span>
            {!step.required ? <Badge variant="outline">Optional</Badge> : null}
          </li>
        ))}
      </ul>
    </div>
  );
}

function DetailsForm({
  setup,
  onSaved,
}: {
  setup: GuardianSetup;
  onSaved: (result: { ok: boolean; message: string }) => void;
}) {
  const [pending, startTransition] = useTransition();
  const [name, setName] = useState(setup.details.name);
  const [relationship, setRelationship] = useState(
    setup.details.relationship ?? "",
  );
  const [other, setOther] = useState(setup.details.relationship_other ?? "");
  const [phone, setPhone] = useState(setup.details.phone ?? "");
  const [dob, setDob] = useState(setup.details.date_of_birth ?? "");
  const [address, setAddress] = useState(setup.details.address ?? "");

  function save(event: React.FormEvent) {
    event.preventDefault();
    startTransition(async () => {
      onSaved(
        await saveGuardianProfileAction({
          name,
          relationship,
          ...(relationship === "other" ? { relationship_other: other } : {}),
          phone,
          date_of_birth: dob,
          ...(address.trim() ? { address } : {}),
        }),
      );
    });
  }

  return (
    <Panel
      title="Your details"
      description="They must match your photo ID. Your phone number is kept for our team and is never shown to clubs."
    >
      <form onSubmit={save} className="grid gap-4 sm:grid-cols-2">
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="g-name">Full name</Label>
          <Input
            id="g-name"
            required
            value={name}
            onChange={(event) => setName(event.target.value)}
            autoComplete="name"
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="g-email">Email</Label>
          <Input id="g-email" value={setup.details.email} readOnly disabled />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="g-relationship">
            Your relationship to the player
          </Label>
          <SelectField
            id="g-relationship"
            value={relationship}
            onChange={setRelationship}
            options={setup.relationships.map((item) => ({
              value: item.value,
              label: item.label,
            }))}
            placeholder="Choose…"
            required
          />
        </div>
        {relationship === "other" ? (
          <div className="flex flex-col gap-1.5">
            <Label htmlFor="g-other">Describe the relationship</Label>
            <Input
              id="g-other"
              required
              maxLength={80}
              value={other}
              onChange={(event) => setOther(event.target.value)}
            />
          </div>
        ) : null}
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="g-phone">Phone number</Label>
          <Input
            id="g-phone"
            required
            type="tel"
            inputMode="tel"
            autoComplete="tel"
            placeholder="+44 7700 900123"
            value={phone}
            onChange={(event) => setPhone(event.target.value)}
          />
        </div>
        <div className="flex flex-col gap-1.5">
          <Label htmlFor="g-dob">Date of birth</Label>
          <DateField
            id="g-dob"
            value={dob}
            onChange={setDob}
            startMonth={new Date(1930, 0)}
            endMonth={new Date()}
            placeholder="Pick your date of birth"
          />
        </div>
        <div className="flex flex-col gap-1.5 sm:col-span-2">
          <Label htmlFor="g-address">Home address (optional)</Label>
          <Input
            id="g-address"
            maxLength={300}
            autoComplete="street-address"
            value={address}
            onChange={(event) => setAddress(event.target.value)}
          />
        </div>
        <div className="sm:col-span-2">
          <Button type="submit" disabled={pending || !relationship || !dob}>
            {pending ? "Saving…" : "Save details"}
          </Button>
        </div>
      </form>
    </Panel>
  );
}

function PaperCard({
  paper,
  row,
  maxKb,
  onDone,
}: {
  paper: (typeof PAPERS)[number];
  row: GuardianDocumentRow | null;
  maxKb: number;
  onDone: (result: { ok: boolean; message: string }) => void;
}) {
  const [pending, startTransition] = useTransition();
  const input = useRef<HTMLInputElement>(null);
  const [error, setError] = useState<string | null>(null);

  function choose(file: File | undefined) {
    if (!file) return;
    const extension = file.name.split(".").pop()?.toLowerCase() ?? "";
    if (!["pdf", "jpg", "jpeg", "png", "heic", "heif"].includes(extension))
      return setError("Choose a PDF, JPG, PNG or HEIC file.");
    if (file.size > maxKb * 1024)
      return setError(
        `The file is too big. The limit is ${Math.round(maxKb / 1024)} MB.`,
      );

    setError(null);
    const body = new FormData();
    body.set("type", paper.type);
    body.set("file", file);
    startTransition(async () => {
      const result = await uploadGuardianDocumentAction(null, body);
      if (!result.ok) setError(result.message);
      onDone(result);
    });
  }

  function remove() {
    if (!row) return;
    startTransition(async () =>
      onDone(await deleteGuardianDocumentAction(row.id)),
    );
  }

  return (
    <Panel
      title={paper.title}
      action={
        paper.optional ? (
          <Badge variant="outline">Optional</Badge>
        ) : row ? (
          <Badge variant={row.status === "clean" ? "success" : "warning"}>
            {row.status === "clean" ? "Ready" : "Being checked"}
          </Badge>
        ) : (
          <Badge variant="warning">Needed</Badge>
        )
      }
    >
      <div className="flex flex-col gap-3">
        <p className="text-sm text-muted-foreground">{paper.help}</p>

        {row ? (
          <div className="flex items-center gap-3 rounded-xl border border-border bg-muted/40 p-3">
            <Lock
              className="size-4 shrink-0 text-muted-foreground"
              aria-hidden
            />
            <div className="min-w-0 flex-1">
              <p className="truncate text-sm font-semibold">{row.name}</p>
              <p className="text-xs text-muted-foreground">
                {formatBytes(row.size)} · uploaded {formatDate(row.uploaded_at)}
              </p>
            </div>
            <Button asChild type="button" variant="outline" size="sm">
              <a
                href={`/api/documents/${row.id}/file?inline=1`}
                target="_blank"
                rel="noreferrer"
              >
                Open
              </a>
            </Button>
            <Button
              type="button"
              variant="ghost"
              size="icon-sm"
              aria-label={`Delete ${paper.title}`}
              disabled={pending}
              onClick={remove}
            >
              <Trash2 aria-hidden />
            </Button>
          </div>
        ) : null}

        <input
          ref={input}
          type="file"
          accept={ACCEPT}
          className="sr-only"
          tabIndex={-1}
          onChange={(event) => {
            choose(event.target.files?.[0]);
            event.target.value = "";
          }}
        />
        <div>
          <Button
            type="button"
            variant={row ? "outline" : "default"}
            disabled={pending}
            onClick={() => input.current?.click()}
          >
            <FileUp aria-hidden />{" "}
            {pending ? "Uploading…" : row ? "Replace" : "Upload"}
          </Button>
        </div>
        {error ? (
          <p role="alert" className="text-sm text-destructive">
            {error}
          </p>
        ) : null}
        <p className="text-xs text-muted-foreground">
          Only you and the Clearing+ team can open it, never a club or the
          player. It is deleted automatically 90 days after our decision.
        </p>
      </div>
    </Panel>
  );
}
