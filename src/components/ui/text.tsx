import { canShow, isTodo, stripTodo } from "@/lib/content";

/** Prints text, or a clearly marked reminder if it is still a placeholder. */
export function Text({ children }: { children: string }) {
  if (!canShow(children)) return null;
  if (isTodo(children)) return <span className="todo inline-block">To do: {stripTodo(children)}</span>;
  return <>{children}</>;
}
