import { View, Text, ImageBackground, Pressable } from "react-native";
import { ArrowLeft } from "lucide-react-native";
import { router } from "expo-router";
import { SafeAreaView } from "react-native-safe-area-context";
import { Brand, Tagline } from "./Brand";
import { HERO_IMAGE } from "@/constants/theme";

export function AuthHero() {
  return (
    <ImageBackground source={{ uri: HERO_IMAGE }} className="h-72" resizeMode="cover">
      <View className="flex-1 bg-black/40">
        <SafeAreaView className="flex-1 justify-between px-5 py-2">
          <Pressable onPress={() => router.back()} className="w-9 h-9 items-center justify-center">
            <ArrowLeft size={22} color="#fff" />
          </Pressable>
          <View className="items-center pb-6">
            <Brand light />
            <View className="mt-1">
              <Tagline light />
            </View>
          </View>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}
