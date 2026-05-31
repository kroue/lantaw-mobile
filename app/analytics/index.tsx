import { View, Text, ScrollView, Image, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { LineChart } from "lucide-react-native";
import { router } from "expo-router";
import { ScreenHeader } from "@/components/ScreenHeader";

const ADS = [
  { id: "sip", title: "Sip Pure Perfection", img: "https://images.unsplash.com/photo-1495474472287-4d71bcdd2085?w=300" },
  { id: "run", title: "Run Further, Run Faster", img: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=300" },
  { id: "pc", title: "Protect your PCs", img: "https://images.unsplash.com/photo-1517336714731-489689fd1ca8?w=300" },
];

export default function Analytics() {
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScreenHeader title="Analytics" />
      <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }}>
        <Text className="text-sm text-brand-black">
          Here's a list of your ads. Please click any to view the statistics and performance of your AD
        </Text>
        {ADS.map((a) => (
          <Pressable
            key={a.id}
            onPress={() => router.push({ pathname: "/analytics/[id]", params: { id: a.id } })}
            className="bg-white rounded-2xl p-3 flex-row items-center gap-3"
          >
            <Image source={{ uri: a.img }} className="w-20 h-20 rounded-xl" />
            <View className="flex-1">
              <Text className="font-semibold text-brand-black">{a.title}</Text>
              <Text className="text-xs text-brand-muted mt-0.5">AD Created: 18 May 2024</Text>
              <View className="flex-row items-center gap-1 mt-2">
                <LineChart size={14} color="#FF0000" />
                <Text className="text-brand-red font-semibold text-sm">View Analytics</Text>
              </View>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
