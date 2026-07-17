/** Tiny classnames joiner — same idea as the `cn` helper used across the earn apps. */
export function cn(...classes: Array<string | false | null | undefined>): string {
  return classes.filter(Boolean).join(' ')
}
