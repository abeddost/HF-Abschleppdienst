import Link from "next/link";
import type { ReactNode } from "react";
import type { Block, Section } from "@/content/blocks";
import { JumpStartScrolly, TriangleScrolly } from "./Scrolly";

/** [label](/path) links and **bold** inside a text */
export function Inline({ text }: { text: string }) {
  const out: ReactNode[] = [];
  const re = /\[([^\]]+)\]\(([^)]+)\)|\*\*([^*]+)\*\*/g;
  let last = 0;
  let m: RegExpExecArray | null;
  while ((m = re.exec(text))) {
    if (m.index > last) out.push(text.slice(last, m.index));
    if (m[1]) {
      out.push(
        m[2].startsWith("/") ? (
          <Link key={m.index} href={m[2]} className="prose-link">
            {m[1]}
          </Link>
        ) : (
          <a key={m.index} href={m[2]} className="prose-link" rel="noopener noreferrer">
            {m[1]}
          </a>
        ),
      );
    } else out.push(<strong key={m.index}>{m[3]}</strong>);
    last = re.lastIndex;
  }
  if (last < text.length) out.push(text.slice(last));
  return <>{out}</>;
}

function BlockView({ block }: { block: Block }) {
  if ("p" in block)
    return (
      <p>
        <Inline text={block.p} />
      </p>
    );
  if ("list" in block)
    return (
      <ul className="prose-list">
        {block.list.map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </ul>
    );
  if ("steps" in block)
    return (
      <ol className="prose-steps">
        {block.steps.map((item) => (
          <li key={item}>
            <Inline text={item} />
          </li>
        ))}
      </ol>
    );
  if ("widget" in block) return block.widget === "jumpstart" ? <JumpStartScrolly /> : <TriangleScrolly />;
  return (
    <p className="prose-note">
      <Inline text={block.note} />
    </p>
  );
}

export function Sections({ sections }: { sections: readonly Section[] }) {
  return (
    <div className="prose">
      {sections.map((s) => (
        <section key={s.h}>
          <h2>{s.h}</h2>
          {s.blocks.map((b, i) => (
            <BlockView key={i} block={b} />
          ))}
        </section>
      ))}
    </div>
  );
}
