"use client";

import { useActionState, useState } from "react";

import { reportConcernAction } from "@/app/(guardian)/guardian/actions";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from "@/components/ui/select";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { safeguardingCategories, type SafeguardingCategory } from "@/lib/account/safeguarding";

export function SafeguardingForm() {
  const [state, formAction, pending] = useActionState(
    reportConcernAction,
    null,
  );
  const [category, setCategory] = useState<SafeguardingCategory | "">("");

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="category" value={category} />
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="concern-category">What is this about?</Label>
        <Select value={category} onValueChange={(value) => setCategory(value as SafeguardingCategory)} disabled={pending}>
          <SelectTrigger id="concern-category" className="w-full">
            <SelectValue placeholder="Choose a concern type" />
          </SelectTrigger>
          <SelectContent>
            {Object.entries(safeguardingCategories).map(([value, label]) => (
              <SelectItem key={value} value={value}>
                {label}
              </SelectItem>
            ))}
          </SelectContent>
        </Select>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="concern-summary">What happened?</Label>
        <Textarea
          id="concern-summary"
          name="summary"
          required
          minLength={12}
          maxLength={4000}
          rows={6}
          placeholder="Include names, dates and where it happened if you can."
        />
        <p className="text-xs text-muted-foreground">At least 12 characters.</p>
      </div>
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="concern-files">Attach evidence (optional)</Label>
        <Input id="concern-files" name="attachments" type="file" multiple accept=".jpg,.jpeg,.png,.pdf" disabled={pending} />
        <p className="text-xs text-muted-foreground">Screenshots, photos or a PDF. Up to 5 files of 10 MB each. Only the safeguarding team can open them.</p>
      </div>
      {state ? <p role={state.ok ? "status" : "alert"} className={state.ok ? "text-sm text-foreground" : "text-sm text-destructive"}>{state.message}</p> : null}
      <div className="flex justify-end">
        <Button type="submit" disabled={pending || !category}>
          {pending ? "Sending…" : "Send to the safeguarding team"}
        </Button>
      </div>
    </form>
  );
}
