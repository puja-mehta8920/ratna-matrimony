export const FREE_PROFILE_LIMIT = 2;

export function canOpenProfile(membership: string, viewedIds: string[], profileId: string) {
  return membership !== "Free" || viewedIds.includes(profileId) || viewedIds.length < FREE_PROFILE_LIMIT;
}

export function remainingFreeViews(membership: string, viewedIds: string[]) {
  return membership === "Free" ? Math.max(0, FREE_PROFILE_LIMIT - viewedIds.length) : null;
}
