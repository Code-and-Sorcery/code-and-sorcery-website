import type { ReactNode } from "react";

import { TransitionLink } from "./ViewTransitions";

const TOKEN = /\*\*([^*]+)\*\*|`([^`]+)`|\[([^\]]+)\]\(([^)]+)\)/g;

/**
 * Renders the minimal markup used in the content dictionaries: bold, backtick
 * code spans, and links. Anything else is plain text. The French spacing is
 * already in the strings — see getDictionary.
 */
export function RichText({ text }: { text: string }): ReactNode {
  const nodes: ReactNode[] = [];
  let cursor = 0;
  let key = 0;

  for (const match of text.matchAll(TOKEN)) {
    const at = match.index ?? 0;
    if (at > cursor) nodes.push(text.slice(cursor, at));

    const [raw, bold, code, label, href] = match;

    if (bold) {
      nodes.push(<strong key={key++}>{bold}</strong>);
    } else if (code) {
      nodes.push(<code key={key++}>{code}</code>);
    } else if (label && href) {
      const external = /^(https?:|mailto:)/.test(href);
      nodes.push(
        external ? (
          <a
            key={key++}
            href={href}
            {...(href.startsWith("http")
              ? { target: "_blank", rel: "noreferrer noopener" }
              : {})}
          >
            {label}
          </a>
        ) : (
          <TransitionLink key={key++} href={href}>
            {label}
          </TransitionLink>
        ),
      );
    }

    cursor = at + raw.length;
  }

  if (cursor < text.length) nodes.push(text.slice(cursor));
  return nodes;
}
