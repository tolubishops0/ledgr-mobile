import React from "react";
import { ScrollView, View } from "react-native";

interface CardProps {
  children: React.ReactNode;
  className?: string;
}

export function Card({ children, className = "" }: CardProps) {
  return (
    <View
      className={`
        bg-gray-50 dark:bg-zinc-900
        border border-gray-200 dark:border-zinc-800
        rounded-xl shadow-sm
        ${className}
      `}
    >
      {children}
    </View>
  );
}

export function CardHeader({ children, className = "" }: CardProps) {
  return (
    <View
      className={`
        px-5 pt-5 pb-3 flex-row items-center justify-between
        ${className}
      `}
    >
      {children}
    </View>
  );
}

export function CardContent({ children, className = "" }: CardProps) {
  return (
    <ScrollView
      className={`
        px-5 py-3
        ${className}
      `}
      showsVerticalScrollIndicator={false}
    >
      {children}
    </ScrollView>
  );
}

export function CardFooter({ children, className = "" }: CardProps) {
  return (
    <View
      className={`
        px-5 pt-3 pb-5 border-t border-gray-200 dark:border-zinc-800
        flex-row items-center gap-3
        ${className}
      `}
    >
      {children}
    </View>
  );
}
