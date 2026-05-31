import { View, Text, ScrollView, Image, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeft, Star } from "lucide-react-native";
import { router } from "expo-router";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function RewardDetail() {
  return (
    <SafeAreaView className="flex-1 bg-white" edges={["top"]}>
      <ScrollView contentContainerStyle={{ paddingBottom: 100 }}>
        <View className="h-72 bg-zinc-100 relative">
          <Image
            source={{ uri: "https://images.unsplash.com/photo-1592434134753-a70baf7979d5?w=900" }}
            className="w-full h-full"
          />
          <Pressable onPress={() => router.back()} className="absolute top-4 left-4 w-10 h-10 bg-white/80 rounded-full items-center justify-center">
            <ArrowLeft size={20} color="#0A0A0A" />
          </Pressable>
          <View className="absolute bottom-4 left-4 bg-black/60 rounded-md px-3 py-1.5 flex-row items-center gap-1">
            <Star size={14} color="#EAB308" fill="#EAB308" />
            <Text className="text-white text-xs font-semibold">100,000 points</Text>
          </View>
        </View>

        <View className="p-5 gap-4">
          <View className="flex-row justify-between items-start">
            <View className="flex-1">
              <Text className="text-xl font-bold text-brand-black">Kindle E-book Reader</Text>
              <Text className="text-xs text-brand-muted mt-1">Offer expires 30 December 2024</Text>
            </View>
            <View className="bg-brand-black rounded px-2 py-1"><Text className="text-white text-[10px] font-bold">amazon</Text></View>
          </View>

          <View className="bg-zinc-50 border border-brand-border rounded-2xl p-4">
            <Text className="font-semibold mb-2">Description</Text>
            <Text className="text-sm text-brand-black/80">
              Discover the joy of reading with the Amazon Kindle E-book Reader. Designed for avid readers, the Kindle offers a seamless reading experience with its glare-free display and lightweight design.
            </Text>
          </View>

          <View className="bg-zinc-50 border border-brand-border rounded-2xl p-4 gap-1">
            <Text className="font-semibold mb-1">Product Specifications</Text>
            {[
              "Display: 6-inch glare-free touchscreen",
              "Storage: 8GB, holds thousands of books",
              "Battery Life: Lasts weeks on a single charge",
              "Weight: Lightweight and portable, weighs just 174g",
              "Connectivity: Wi-Fi for easy downloading of books",
              "Special Features: Adjustable front light for day",
            ].map((b) => (
              <Text key={b} className="text-sm text-brand-black/80">• {b}</Text>
            ))}
          </View>
        </View>
      </ScrollView>
      <View className="absolute bottom-0 left-0 right-0 p-5 bg-white border-t border-brand-border">
        <PrimaryButton label="Redeem" onPress={() => router.push("/rewards/redeem")} />
      </View>
    </SafeAreaView>
  );
}
