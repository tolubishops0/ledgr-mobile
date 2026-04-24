import React from "react";
import { Image, Text, View } from "react-native";

type AvatarSize = "sm" | "md" | "lg";

interface AvatarProps {
  src?: string | null;
  alt?: string;
  initials?: string;
  size?: AvatarSize;
  className?: string;
}

const sizeMap: Record<AvatarSize, string> = {
  sm: "w-7 h-7 text-xs",
  md: "w-9 h-9 text-sm",
  lg: "w-12 h-12 text-base",
};

export function Avatar({
  src,
  initials,
  size = "md",
  className = "",
}: AvatarProps) {
  const [imgError, setImgError] = React.useState(false);

  const base = `rounded-full overflow-hidden items-center justify-center bg-green-600 ${sizeMap[size]} ${className}`;

  if (src && !imgError) {
    return (
      <View className={base}>
        <Image
          source={{ uri: src }}
          className="w-full h-full"
          resizeMode="cover"
          onError={() => setImgError(true)}
        />
      </View>
    );
  }

  return (
    <View className={base}>
      <Text className="text-white font-semibold">
        {initials ? initials.slice(0, 2).toUpperCase() : "?"}
      </Text>
    </View>
  );
}
