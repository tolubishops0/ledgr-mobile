import React from "react";
import { Pressable, Text, TextInput } from "react-native";

const baseInput =
  "w-full px-3 py-2 text-sm rounded-lg border bg-white dark:bg-zinc-950 text-gray-900 dark:text-zinc-50 border-gray-200 dark:border-zinc-800";

const errorClass = "border-red-500";

type LabelProps = {
  children: React.ReactNode;
  className?: string;
};

export function Label({ children, className = "" }: LabelProps) {
  return (
    <Text
      className={`text-sm font-medium text-gray-700 dark:text-zinc-300 mb-1 ${className}`}
    >
      {children}
    </Text>
  );
}

type InputProps = {
  error?: boolean;
  value?: string;
  onChangeText?: (text: string) => void;
  placeholder?: string;
  secureTextEntry?: boolean;
  className?: string;
};

export function Input({ error, className = "", ...props }: InputProps) {
  return (
    <TextInput
      className={`${baseInput} ${error ? errorClass : ""} ${className}`}
      placeholderTextColor="#9CA3AF"
      {...props}
    />
  );
}

type TextareaProps = {
  error?: boolean;
  value?: string;
  onChangeText?: (text: string) => void;
  className?: string;
};

export function Textarea({ error, className = "", ...props }: TextareaProps) {
  return (
    <TextInput
      multiline
      numberOfLines={4}
      className={`${baseInput} min-h-[80px] ${error ? errorClass : ""} ${className}`}
      placeholderTextColor="#9CA3AF"
      {...props}
    />
  );
}

type SelectProps = {
  value?: string;
  onPress?: () => void;
  error?: boolean;
  className?: string;
};

export function Select({ value, error, className = "", onPress }: SelectProps) {
  return (
    <Pressable
      onPress={onPress}
      className={`${baseInput} ${error ? errorClass : ""} ${className}`}
    >
      <Text className="text-gray-900 dark:text-zinc-50">
        {value || "Select..."}
      </Text>
    </Pressable>
  );
}
