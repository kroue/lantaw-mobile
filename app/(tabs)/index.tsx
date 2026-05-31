import { View, Text, ScrollView, Pressable, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Bell, LayoutGrid, ArrowRight } from "lucide-react-native";
import { router } from "expo-router";
import { Brand } from "@/components/Brand";
import { PrimaryButton } from "@/components/PrimaryButton";

const ADVERTISERS = [
  {
    id: "1",
    name: "Brewed Bliss",
    title: "Sip Pure Perfection",
    subtitle: "Premium artisanal coffee brewed...",
    image: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=600",
  },
  {
    id: "2",
    name: "Stride Sports",
    title: "Run Further, Run Faster",
    subtitle: "Innovative sportswear and gear...",
    image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=600",
  },
];

export default function Home() {
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <View className="flex-row items-center justify-between px-5 py-3">
        <Brand />
        <View className="flex-row items-center gap-4">
          <Bell size={22} color="#0A0A0A" />
          <LayoutGrid size={22} color="#0A0A0A" />
        </View>
      </View>

      <ScrollView className="flex-1" contentContainerStyle={{ paddingBottom: 24 }}>
        <View className="mx-5 bg-white rounded-2xl p-5 flex-row items-center">
          <View className="flex-1 gap-4">
            <Text className="text-xl font-bold text-brand-black leading-snug">
              Connect Globally, Advertise Locally with Lantaw!
            </Text>
            <Pressable className="bg-brand-red self-start px-5 h-10 rounded-xl items-center justify-center">
              <Text className="text-white font-semibold">Get Started</Text>
            </Pressable>
          </View>
        </View>

        <View className="flex-row items-center justify-between px-5 mt-4">
          <View className="flex-row gap-1">
            {[0, 1, 2, 3].map((i) => (
              <View
                key={i}
                className={`h-2 rounded-full ${i === 0 ? "w-4 bg-brand-black" : "w-2 bg-zinc-300"}`}
              />
            ))}
          </View>
          <ArrowRight size={18} color="#0A0A0A" />
        </View>

        <Text className="text-lg font-bold text-brand-black mt-6 mx-5">New Advertisers</Text>
        <ScrollView horizontal showsHorizontalScrollIndicator={false} className="mt-3" contentContainerStyle={{ paddingHorizontal: 20, gap: 12 }}>
          {ADVERTISERS.map((a) => (
            <Pressable
              key={a.id}
              onPress={() => router.push({ pathname: "/ads/[id]", params: { id: a.id } })}
              className="w-44 h-64 rounded-2xl overflow-hidden bg-white"
            >
              <Image source={{ uri: a.image }} className="w-full h-full" />
              <View className="absolute inset-0 bg-black/30" />
              <View className="absolute top-3 left-3 bg-white/90 rounded-full px-3 py-1">
                <Text className="text-xs font-semibold">{a.name}</Text>
              </View>
              <View className="absolute bottom-3 left-3 right-3">
                <Text className="text-white font-bold">{a.title}</Text>
                <Text className="text-white/80 text-xs mt-1" numberOfLines={1}>{a.subtitle}</Text>
              </View>
            </Pressable>
          ))}
        </ScrollView>
      </ScrollView>
    </SafeAreaView>
  );
}
