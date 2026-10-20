import type { ReactNode } from "react";

type DeferredSectionProps = {
  children: ReactNode;
  minHeight?: number;
};

export default function DeferredSection({
  children,
  minHeight = 600,
}: DeferredSectionProps) {
  return (
    <div
      style={{
        contentVisibility: "auto",
        containIntrinsicSize: `auto ${minHeight}px`,
      }}>
      {children}
    </div>
  );
}
