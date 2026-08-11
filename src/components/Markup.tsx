import { Fragment, type ReactNode } from 'react';

// Minimal inline renderer for the authored content: **bold** and *italic*.
// The content uses no other markdown inside paragraphs. Order matters: match
// ** before * so "**x**" is not mis-parsed as two italics.

const TOKEN = /(\*\*[^*]+\*\*|\*[^*]+\*)/g;

export function Inline({ text }: { text: string }): ReactNode {
  const parts = text.split(TOKEN);
  return parts.map((part, i) => {
    if (part.startsWith('**') && part.endsWith('**')) {
      return <strong key={i}>{part.slice(2, -2)}</strong>;
    }
    if (part.startsWith('*') && part.endsWith('*')) {
      return <em key={i}>{part.slice(1, -1)}</em>;
    }
    return <Fragment key={i}>{part}</Fragment>;
  });
}

/** Render a paragraph string. A whole paragraph that is just **bold** becomes
 *  a subheading (used for "Мона Лиза", "Брак в Кане", etc. in adult mode). */
export function Paragraph({ text }: { text: string }): ReactNode {
  const trimmed = text.trim();
  const isSubhead = /^\*\*[^*]+\*\*$/.test(trimmed);
  if (isSubhead) {
    return <h3 className="subhead">{trimmed.slice(2, -2)}</h3>;
  }
  return (
    <p>
      <Inline text={text} />
    </p>
  );
}

/** Render a block of text that may contain \n\n paragraph breaks. */
export function Prose({ text }: { text: string }): ReactNode {
  return text
    .split(/\n\n+/)
    .map((para, i) => <Paragraph key={i} text={para} />);
}
