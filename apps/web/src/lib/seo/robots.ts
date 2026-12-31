export function robotsDirective(
  environment: string | undefined,
  allowIndexing: string | undefined,
): string {
  return environment === "production" && allowIndexing === "true"
    ? "index, follow"
    : "noindex, nofollow";
}
