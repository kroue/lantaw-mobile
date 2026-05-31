import { View, Text, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { router } from "expo-router";
import { PrimaryButton } from "@/components/PrimaryButton";
import { Brand } from "@/components/Brand";
import { HERO_IMAGE } from "@/constants/theme";

export default function Onboarding() {
  return (
    <ImageBackground source={{ uri: HERO_IMAGE }} className="flex-1" resizeMode="cover">
      <View className="flex-1 bg-black/40">
        <SafeAreaView className="flex-1 justify-end px-6 pb-10">
          <View className="mb-10">
            <Brand light />
            <Text className="text-white text-4xl font-bold mt-4">Unleash Your</Text>
            <Text className="text-4xl font-bold">
              <Text className="text-brand-red">Advertising</Text>
              <Text className="text-white"> Potential</Text>
            </Text>
          </View>
          <View className="gap-3">
            <PrimaryButton label="Sign Up" variant="light" onPress={() => router.push("/auth/signup")} />
            <PrimaryButton label="Log In" variant="outline" onPress={() => router.push("/auth/login")} />
          </View>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}
