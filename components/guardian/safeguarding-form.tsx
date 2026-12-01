"use client";

import { useActionState, useEffect, useState } from "react";
import { toast } from "sonner";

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
import { Textarea } from "@/components/ui/textarea";
import { safeguardingCategories } from "@/lib/preview/guardian";

export function SafeguardingForm() {
  const [state, formAction, pending] = useActionState(
    reportConcernAction,
    null,
  );
  const [category, setCategory] = useState(safeguardingCategories[0]);

  useEffect(() => {
    if (!state) return;
    if (state.ok) {
      toast.success(state.message);
    } else {
      toast.error(state.message);
    }
  }, [state]);

  return (
    <form action={formAction} className="space-y-4">
      <input type="hidden" name="category" value={category} />
      <div className="flex flex-col gap-1.5">
        <Label htmlFor="concern-category">What is this about?</Label>
        <Select value={category} onValueChange={setCategory}>
          <SelectTrigger id="concern-category" className="w-full">
            <SelectValue />
          </SelectTrigger>
          <SelectContent>
            {safeguardingCategories.map((item) => (
              <SelectItem key={item} value={item}>
                {item}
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
      <div className="flex justify-end">
        <Button type="submit" disabled={pending}>
          {pending ? "Sending…" : "Send to the safeguarding team"}
        </Button>
      </div>
    </form>
  );
}
