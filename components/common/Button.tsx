import { ReactNode } from "react";

interface ButtonProps {
  children: ReactNode;
  variant?: "primary" | "secondary";
  icon?: ReactNode;
}

export default function Button({
  children,
  variant = "primary",
  icon,
}: ButtonProps) {
  return (
    <button
      className={`
        flex
        items-center
        justify-center
        gap-2
        rounded-xl
        px-6
        py-3
        font-medium
        transition-all
        duration-300
        ${
          variant === "primary"
            ? "bg-cyan-400 text-black hover:scale-105 hover:bg-cyan-300"
            : "border border-zinc-700 text-white hover:border-cyan-400 hover:text-cyan-400"
        }
      `}
    >
      {icon}
      {children}
    </button>
  );
}