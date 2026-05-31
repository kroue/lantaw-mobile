import { View, Text, Pressable } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { router } from "expo-router";
import { ReactNode } from "react";

export function ScreenHeader({ title, right }: { title: string; right?: ReactNode }) {
  return (
    <View className="flex-row items-center justify-between px-5 py-3">
      <View className="flex-row items-center gap-3 flex-1">
        <Pressable onPress={() => router.back()} className="w-9 h-9 items-center justify-center">
          <ArrowLeft size={22} color="#0A0A0A" />
        </Pressable>
        <Text className="text-xl font-semibold text-brand-black">{title}</Text>
      </View>
      {right}
    </View>
  );
}
