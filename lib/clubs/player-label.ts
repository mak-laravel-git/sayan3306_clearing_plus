/** Claim stages from which a club may see the player's name: the PPM has approved the Claim. */
const NAME_VISIBLE_STAGES = new Set(["Approved", "Discussion", "Trial & Club Negotiations", "Placement"])

export function claimRevealsName(stage: string): boolean {
  return NAME_VISIBLE_STAGES.has(stage)
}

/** "Kai Mensah" becomes "K.M." */
export function playerInitials(name: string): string {
  const letters = name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .map((part) => `${part[0]!.toUpperCase()}.`)
  return letters.join("") || "?"
}

/** Clubs see initials only until a Claim for the player is approved. */
export function clubPlayerLabel(name: string, revealed: boolean): string {
  return revealed ? name : playerInitials(name)
}
