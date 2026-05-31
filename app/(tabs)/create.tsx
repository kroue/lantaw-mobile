import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Image as ImageIcon, Video } from "lucide-react-native";
import { router } from "expo-router";

type Plan = {
  icon: "image" | "video";
  title: string;
  badge: string;
  bullets: string[];
};

const PLANS: Plan[] = [
  {
    icon: "image",
    title: "Static ADS",
    badge: "Poster Image",
    bullets: ["10 seconds (countdown timer) (0.02)", "Static image design", "5000 views potential", "Price: 550php/10 USD"],
  },
  {
    icon: "video",
    title: "Video ADS",
    badge: "10 secs",
    bullets: ["10 seconds (countdown timer) (0.10)", "Video Upload or URL", "2000 views potential", "Price: 1100php/20 USD"],
  },
  {
    icon: "video",
    title: "Video ADS",
    badge: "60 Secs",
    bullets: ["60 seconds (countdown timer) (0.20)", "Static image design", "2000 views potential", "Price: 2200php/40 USD"],
  },
];

export default function CreateAds() {
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <Text className="text-2xl font-bold text-brand-black px-5 py-4">Create Ads</Text>
      <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }}>
        {PLANS.map((p, i) => (
          <View key={i} className="bg-white rounded-2xl overflow-hidden border border-brand-border">
            <View className="flex-row items-center justify-between px-4 py-3 border-b border-brand-border">
              <View className="flex-row items-center gap-2">
                {p.icon === "image" ? (
                  <ImageIcon size={18} color="#0A0A0A" />
                ) : (
                  <Video size={18} color="#0A0A0A" />
                )}
                <Text className="font-semibold text-brand-black">{p.title}</Text>
              </View>
              <Text className="text-xs text-brand-muted">{p.badge}</Text>
            </View>
            <View className="px-5 py-3 gap-1">
              {p.bullets.map((b) => (
                <Text key={b} className="text-sm text-brand-black">• {b}</Text>
              ))}
            </View>
            <Pressable
              onPress={() => router.push("/create-ads/payment")}
              className="border-t border-brand-border py-3 items-center"
            >
              <Text className="text-brand-red font-bold tracking-wider">AVAIL</Text>
            </Pressable>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
