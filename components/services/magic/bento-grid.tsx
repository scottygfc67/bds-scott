// Adapted from https://magicui.design/r/bento-grid.json (MIT, see LICENSE.md)
import type { ComponentPropsWithoutRef, ReactNode } from "react";
interface BentoGridProps extends ComponentPropsWithoutRef<"div"> {
  /** The `BentoCard` elements rendered inside the grid. */
  children: ReactNode;
  /** Additional CSS classes for the grid container. */
  className?: string;
}

export const BentoGrid = ({
  children,
  className,
  ...props
}: BentoGridProps) => {
  return (
    <div className={className} {...props}>
      {children}
    </div>
  );
};
