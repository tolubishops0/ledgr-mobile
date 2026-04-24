import React from "react";
import { Text } from "react-native";

type BadgeVariant = "success" | "warning" | "destructive" | "default";

interface BadgeProps {
  variant?: BadgeVariant;
  children: React.ReactNode;
  className?: string;
}

const variantClasses: Record<BadgeVariant, string> = {
  success:
    "bg-green-100 border-green-200 text-green-700 dark:bg-green-900/30 dark:text-green-400 dark:border-green-800",
  warning:
    "bg-amber-100 border-amber-200 text-amber-700 dark:bg-amber-900/30 dark:text-amber-400 dark:border-amber-800",
  destructive:
    "bg-red-100 border-red-200 text-red-700 dark:bg-red-900/30 dark:text-red-400 dark:border-red-800",
  default:
    "bg-gray-100 border-gray-200 text-gray-600 dark:bg-zinc-800 dark:text-zinc-400 dark:border-zinc-700",
};

export function Badge({
  variant = "default",
  children,
  className = "",
}: BadgeProps) {
  return (
    <Text
      className={`
        px-2 py-0.5 rounded-full text-xs font-medium border
        ${variantClasses[variant]}
        ${className}
      `}
    >
      {children}
    </Text>
  );
}
