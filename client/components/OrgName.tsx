import { Fragment } from "react";

import { site } from "@/lib/site";

/** Renders text with "K-9" kept on one line: the hyphen is otherwise a
    line-break opportunity ("Las Vegas K-" / "9 Foundation"). */
export function KeepK9({ children }: { children: string }) {
  const parts = children.split("K-9");
  return parts.map((part, i) => (
    <Fragment key={i}>
      {part}
      {i < parts.length - 1 && <span className="whitespace-nowrap">K-9</span>}
    </Fragment>
  ));
}

/** The foundation's name, safe to wrap. */
export function OrgName() {
  return <KeepK9>{site.name}</KeepK9>;
}
