import type { ComponentProps, ElementType } from "react";
import { cn } from "@/lib/utils";

type ContainerProps<T extends ElementType> = {
  as?: T;
  size?: "content" | "narrow" | "prose";
} & Omit<ComponentProps<T>, "as">;

const sizes = {
  content: "max-w-content",
  narrow: "max-w-narrow",
  prose: "max-w-prose",
} as const;

/** Horizontal layout wrapper. All page sections align to this grid. */
export function Container<T extends ElementType = "div">({
  as,
  size = "content",
  className,
  ...props
}: ContainerProps<T>) {
  const Component = as ?? "div";
  return <Component className={cn("mx-auto w-full px-gutter", sizes[size], className)} {...props} />;
}
