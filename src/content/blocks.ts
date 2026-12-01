/**
 * Building blocks of the long-form pages (city pages and guides).
 * Text may contain [label](/path) links and **bold**.
 */
export type Block =
  | { p: string }
  | { list: string[] }
  | { steps: string[] }
  | { note: string };

export type Section = { h: string; blocks: Block[] };

export type Faq = { q: string; a: string };
