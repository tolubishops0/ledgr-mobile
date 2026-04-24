import React from "react";
import { ActivityIndicator, Pressable, Text, View } from "react-native";

type ButtonVariant = "default" | "outline" | "ghost" | "destructive";
type ButtonSize = "sm" | "md" | "lg";

interface ButtonProps {
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  disabled?: boolean;
  children: React.ReactNode;
  onPress?: () => void;
  className?: string;
}

const variantClasses: Record<ButtonVariant, string> = {
  default: "bg-green-600 border-green-600",
  outline: "bg-transparent border-gray-300",
  ghost: "bg-transparent border-transparent",
  destructive: "bg-red-600 border-red-600",
};

const textVariantClasses: Record<ButtonVariant, string> = {
  default: "text-white",
  outline: "text-gray-900 dark:text-white",
  ghost: "text-gray-900 dark:text-white",
  destructive: "text-white",
};

const sizeClasses: Record<ButtonSize, string> = {
  sm: "px-3 py-1.5 rounded-md",
  md: "px-4 py-2 rounded-lg",
  lg: "px-5 py-3 rounded-lg",
};

const textSizeClasses: Record<ButtonSize, string> = {
  sm: "text-xs",
  md: "text-sm",
  lg: "text-base",
};

export function Button({
  variant = "default",
  size = "md",
  loading = false,
  disabled,
  children,
  onPress,
  className = "",
}: ButtonProps) {
  return (
    <Pressable
      onPress={onPress}
      disabled={disabled || loading}
      className={`
        flex-row items-center justify-center border
        opacity-${disabled || loading ? "50" : "100"}
        ${variantClasses[variant]}
        ${sizeClasses[size]}
        ${className}
      `}
    >
      {loading ? (
        <View className="flex-row items-center gap-2">
          <ActivityIndicator color="#fff" />
          <Text
            className={`font-medium ${textSizeClasses[size]} ${textVariantClasses[variant]}`}
          >
            Loading...
          </Text>
        </View>
      ) : (
        <Text
          className={`font-medium ${textSizeClasses[size]} ${textVariantClasses[variant]}`}
        >
          {children}
        </Text>
      )}
    </Pressable>
  );
}
