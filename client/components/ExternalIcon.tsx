/** "Leaves this site" marker for outbound links. Decorative: ExternalLink
    adds the screen-reader text. */
export function ExternalIcon() {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 0 12 12"
      className="ml-1 inline size-3 align-baseline"
    >
      <path
        d="M4 2h6v6M10 2L3 9"
        fill="none"
        stroke="currentColor"
        strokeWidth="1.75"
      />
    </svg>
  );
}
