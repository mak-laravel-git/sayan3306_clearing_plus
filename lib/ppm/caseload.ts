import "server-only"

import { notFound } from "next/navigation"

import { authedRequest } from "@/lib/auth/api"
import { ApiError } from "@/lib/auth/api-error"
import type { ClubStatus } from "@/lib/clubs/types"

type PlayerSummary = { id: number; name: string }
type ClubSummary = { code: string; name: string }
export type AssignedPlayer = PlayerSummary & { email: string; is_minor: boolean; visible: boolean; suspended: boolean }
export type AssignedClub = ClubSummary & { status: ClubStatus }

export function getCaseload() {
  return authedRequest<{ players: PlayerSummary[]; clubs: ClubSummary[] }>("get", "/ppm/assignments")
}

async function getDetails<T>(path: string): Promise<T> {
  try {
    return await authedRequest<T>("get", path)
  } catch (error) {
    if (error instanceof ApiError && error.status === 404) notFound()
    throw error
  }
}

export const getAssignedPlayer = async (id: string) =>
  (await getDetails<{ player: AssignedPlayer }>(`/ppm/players/${encodeURIComponent(id)}`)).player

export const getAssignedClub = async (code: string) =>
  (await getDetails<{ club: AssignedClub }>(`/ppm/clubs/${encodeURIComponent(code)}`)).club
