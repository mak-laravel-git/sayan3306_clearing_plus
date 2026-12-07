"use server";

import { revalidatePath } from "next/cache";

import { toResult, type ActionResult } from "@/lib/actions/result";
import { deleteDocument, uploadDocument } from "@/lib/account/api";
import { requirePortal } from "@/lib/auth/dal";

export async function uploadDocumentAction(_previous: ActionResult | null, formData: FormData): Promise<ActionResult> {
  try {
    await requirePortal("player");

    const file = formData.get("file");
    if (!(file instanceof File) || file.size === 0) return { ok: false, message: "Choose a file." };

    const body = new FormData();
    body.set("type", String(formData.get("type") ?? ""));
    const replaces = formData.get("replaces");
    if (replaces) body.set("replaces", String(replaces));
    body.set("file", file);
    await uploadDocument(body);

    revalidatePath("/player/documents");
    return { ok: true, message: replaces ? "Document replaced." : "Document uploaded." };
  } catch (error) {
    return toResult(error, "Unable to upload the document.");
  }
}

export async function deleteDocumentAction(id: number): Promise<ActionResult> {
  try {
    await requirePortal("player");
    await deleteDocument(id);
    revalidatePath("/player/documents");
    return { ok: true, message: "Document deleted." };
  } catch (error) {
    return toResult(error, "Unable to delete the document.");
  }
}
