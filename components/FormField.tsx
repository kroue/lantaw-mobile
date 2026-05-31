import { View, Text, TextInput, Pressable } from "react-native";
import { ReactNode, useState } from "react";
import { Eye, EyeOff } from "lucide-react-native";

type Props = {
  label: string;
  placeholder?: string;
  value?: string;
  onChangeText?: (v: string) => void;
  secure?: boolean;
  right?: ReactNode;
  multiline?: boolean;
  keyboardType?: "default" | "email-address" | "numeric";
};

export function FormField({
  label,
  placeholder,
  value,
  onChangeText,
  secure,
  right,
  multiline,
  keyboardType = "default",
}: Props) {
  const [hide, setHide] = useState(!!secure);
  return (
    <View className="gap-2">
      <Text className="text-sm font-medium text-brand-black">{label}</Text>
      <View
        className={`flex-row items-center bg-white rounded-xl border border-brand-border px-4 ${
          multiline ? "py-3" : "h-12"
        }`}
      >
        <TextInput
          className="flex-1 text-brand-black text-base"
          placeholder={placeholder}
          placeholderTextColor="#9CA3AF"
          value={value}
          onChangeText={onChangeText}
          secureTextEntry={hide}
          multiline={multiline}
          keyboardType={keyboardType}
          autoCapitalize="none"
          style={multiline ? { minHeight: 90, textAlignVertical: "top" } : undefined}
        />
        {secure ? (
          <Pressable onPress={() => setHide((h) => !h)}>
            {hide ? <EyeOff size={18} color="#9CA3AF" /> : <Eye size={18} color="#9CA3AF" />}
          </Pressable>
        ) : (
          right
        )}
      </View>
    </View>
  );
}
