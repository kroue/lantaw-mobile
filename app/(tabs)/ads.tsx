import { View, Text, ImageBackground } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";

export default function Ads() {
  return (
    <ImageBackground
      source={{ uri: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=900" }}
      className="flex-1"
      resizeMode="cover"
    >
      <View className="flex-1 bg-black/30">
        <SafeAreaView className="flex-1 justify-between px-5" edges={["top"]}>
          <View className="flex-row items-center justify-between mt-4">
            <View className="flex-1 h-1 bg-white/40 rounded-full mr-3">
              <View className="h-1 w-1/2 bg-white rounded-full" />
            </View>
            <View className="bg-black/60 rounded-md px-3 py-1">
              <Text className="text-white text-xs font-semibold">50 pts</Text>
            </View>
          </View>

          <View className="pb-8 gap-3">
            <View className="flex-row items-center gap-2">
              <View className="w-10 h-10 rounded-full bg-white items-center justify-center">
                <Text className="text-brand-red font-bold">Z</Text>
              </View>
              <Text className="text-white font-semibold">Stride Sports</Text>
            </View>
            <Text className="text-white text-xl font-bold">Run Further, Run Faster</Text>
            <Text className="text-white/90 text-sm">
              Innovative sportswear and gear for athletes of all levels. Elevate your performance with Stride.
            </Text>
          </View>
        </SafeAreaView>
      </View>
    </ImageBackground>
  );
}
