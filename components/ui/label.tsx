import React from "react";
import { Text } from "react-native";

interface LabelProps {
  children: React.ReactNode;
  className?: string;
}

export function Label({ children, className = "" }: LabelProps) {
  return (
    <Text
      className={`text-sm font-medium text-gray-700 dark:text-zinc-300 mb-1 ${className}`}
    >
      {children}
    </Text>
  );
}
