import { ReactNode } from "react";

interface BadgeProps {
  children: ReactNode;
}

export default function Badge({ children }: BadgeProps) {
  return (
    <span
      className="
      inline-flex
      items-center
      rounded-full
      border
      border-zinc-700
      bg-white/5
      px-3
      py-1
      text-xs
      text-zinc-300
      backdrop-blur-xl
      "
    >
      {children}
    </span>
  );
}
