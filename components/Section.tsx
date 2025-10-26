import React from "react";

interface SectionProps {
  children: React.ReactNode;
  className?: string;
  height?: "sm" | "md" | "lg";
}

// Универсальный серый блок для лендинга
export default function Section({
  children,
  className = "",
  height = "md",
}: SectionProps) {
  const heights: Record<NonNullable<SectionProps["height"]>, string> = {
    sm: "h-[280px]",
    md: "h-[360px]",
    lg: "h-[420px]",
  };

  return (
    <section
      className={[
        "w-full rounded-md bg-zinc-200 text-center flex items-center justify-center",
        heights[height],
        className,
      ].join(" ")}
    >
      <div className="px-6 text-sm sm:text-base font-semibold text-zinc-800 max-w-2xl leading-6">
        {children}
      </div>
    </section>
  );
}
