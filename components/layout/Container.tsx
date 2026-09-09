import type { ReactNode } from "react";

import { cn } from "@/lib/utils";

type ContainerSize = "narrow" | "default" | "wide";

const sizeClass: Record<ContainerSize, string> = {
  narrow: "max-w-[42rem]",
  default: "max-w-[72rem]",
  wide: "max-w-[80rem]",
};

export type ContainerProps = {
  as?: "div" | "section" | "article" | "header" | "footer" | "nav";
  size?: ContainerSize;
  className?: string;
  children: ReactNode;
};

export function Container({
  as: Comp = "div",
  size = "default",
  className,
  children,
}: ContainerProps) {
  return (
    <Comp
      className={cn(
        "mx-auto w-full min-w-0 px-[var(--container-px)]",
        sizeClass[size],
        className,
      )}
    >
      {children}
    </Comp>
  );
}
