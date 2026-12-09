import type { DocumentList, DocumentRow } from "@/lib/account/api"
import type { RegistrationView } from "@/lib/registration/api"

/**
 * The player's verification checklist, built from the real registration and papers.
 * Nothing here is stored: it is read again whenever the page loads.
 */

export type CheckStatus = "verified" | "pending" | "action_required"

export type VerificationCheck = {
  key: string
  label: string
  description: string
  status: CheckStatus
  /** A short line under the description: when it was checked, or what happens next. */
  note: string
  href: string
  cta: string
  at: string | null
}

export type VerificationSummary = {
  checks: VerificationCheck[]
  completed: number
  total: number
  percent: number
  next: VerificationCheck | null
  lastUpdate: { label: string; at: string } | null
}

function paper(documents: DocumentRow[], type: DocumentRow["type"]): { status: CheckStatus; note: string; at: string | null } {
  const rows = documents.filter((row) => row.type === type)
  const clean = rows.find((row) => row.status === "clean")

  if (clean) {
    return { status: "verified", note: "Checked and stored safely", at: clean.uploaded_at }
  }

  if (rows.some((row) => row.status === "pending_scan")) {
    return { status: "pending", note: "Being scanned for safety", at: rows[0].uploaded_at }
  }

  if (rows.length > 0) {
    return { status: "action_required", note: "The file was rejected. Upload it again.", at: rows[0].uploaded_at }
  }

  return { status: "action_required", note: "Not uploaded yet", at: null }
}

export function buildVerification(registration: RegistrationView, list: DocumentList): VerificationSummary {
  const { steps, status } = registration
  const id = paper(list.documents, "id")
  const evidence = paper(list.documents, "release_evidence")
  const approved = status === "approved"
  const checks: VerificationCheck[] = []

  checks.push({
    key: "profile",
    label: "Football profile",
    description: "Position, preferred foot, height and playing history.",
    status: steps.profile.done ? "verified" : "action_required",
    note: steps.profile.done ? "Completed" : "Not completed yet",
    href: "/player/registration",
    cta: "Complete",
    at: null,
  })

  checks.push({
    key: "id",
    label: "Photo ID",
    description: "A government-issued ID, checked against your name and date of birth.",
    ...id,
    href: "/player/documents",
    cta: "Upload",
  })

  checks.push({
    key: "photo",
    label: "Registration photo",
    description: "A clear photo of you, kept private and used only to confirm who you are.",
    status: steps.photo.done ? "verified" : "action_required",
    note: steps.photo.done ? "Uploaded" : "Not uploaded yet",
    href: "/player/registration",
    cta: "Add photo",
    at: null,
  })

  if (steps.documents.applies) {
    checks.push({
      key: "release_evidence",
      label: "Release evidence",
      description: "Optional: an email, letter or message that shows you were released. If you have none, our team checks the release with the club.",
      // Never "action required": the evidence is optional, so the absence of it only means the team checks it.
      ...(evidence.status === "verified"
        ? evidence
        : { status: "pending" as const, note: evidence.at ? evidence.note : "Nothing added. Our team will check with the club", at: evidence.at }),
      href: "/player/documents",
      cta: "Add evidence",
    })
  }

  if (steps.guardian.applies) {
    const linked = steps.guardian.invited
    const given = steps.guardian.consent_given
    checks.push({
      key: "guardian",
      label: "Guardian consent",
      description: "Because you are under 18, a verified parent or guardian has to give consent.",
      status: given ? "verified" : linked ? "pending" : "action_required",
      note: given ? "Consent given by a verified guardian" : linked ? "Waiting for guardian consent" : "No guardian invited yet",
      href: "/player/guardians",
      cta: "Invite",
      at: null,
    })
  }

  const registrationStatus: CheckStatus = approved ? "verified" : status === "submitted" ? "pending" : "action_required"
  checks.push({
    key: "approval",
    label: "Team approval",
    description: "Our team reviews your documents and profile before you can be shortlisted.",
    status: registrationStatus,
    note: approved
      ? "Approved"
      : status === "submitted"
        ? "With our team now"
        : status === "changes_requested"
          ? (registration.decision_reason ?? "We asked for changes")
          : status === "rejected"
            ? "Not approved"
            : "Send your registration to start the review",
    href: "/player/registration",
    cta: status === "changes_requested" ? "See changes" : "Open",
    at: registration.decided_at,
  })

  const completed = checks.filter((check) => check.status === "verified").length
  const dated = checks.filter((check): check is VerificationCheck & { at: string } => check.at !== null)
  const latest = dated.sort((a, b) => b.at.localeCompare(a.at))[0]

  return {
    checks,
    completed,
    total: checks.length,
    percent: Math.round((completed / checks.length) * 100),
    next: checks.find((check) => check.status === "action_required") ?? checks.find((check) => check.status === "pending") ?? null,
    lastUpdate: latest ? { label: latest.label, at: latest.at } : null,
  }
}
