/**
 * Hook for keeping app-only entry points out of the crawlable link graph.
 * The slim site has none, so the given rel passes through unchanged.
 */
export function crawlLinkRel(href: string, rel?: string): string | undefined {
  return href.startsWith("/api/") && !rel?.includes("nofollow")
    ? `${rel ? `${rel} ` : ""}nofollow`
    : rel;
}
