import { Pressable, Text, ActivityIndicator, View } from "react-native";

type Props = {
  label: string;
  onPress?: () => void;
  variant?: "primary" | "outline" | "light" | "ghost";
  loading?: boolean;
  disabled?: boolean;
};

export function PrimaryButton({ label, onPress, variant = "primary", loading, disabled }: Props) {
  const styles: Record<string, string> = {
    primary: "bg-brand-red",
    outline: "border border-white bg-transparent",
    light: "bg-white",
    ghost: "bg-zinc-200",
  };
  const text: Record<string, string> = {
    primary: "text-white",
    outline: "text-white",
    light: "text-brand-black",
    ghost: "text-zinc-500",
  };
  return (
    <Pressable
      disabled={disabled || loading}
      onPress={onPress}
      className={`h-14 rounded-2xl items-center justify-center ${styles[variant]} ${disabled ? "opacity-60" : ""}`}
    >
      <View className="flex-row items-center gap-2">
        {loading && <ActivityIndicator color={variant === "primary" ? "#fff" : "#000"} />}
        <Text className={`text-base font-semibold ${text[variant]}`}>{label}</Text>
      </View>
    </Pressable>
  );
}
