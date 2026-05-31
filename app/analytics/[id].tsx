import { View, Text, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Users, MapPin } from "lucide-react-native";
import { ScreenHeader } from "@/components/ScreenHeader";

const LOCS = Array.from({ length: 6 }).map(() => ({
  country: "Manila",
  state: "Philippines",
  views: "113,627",
}));

export default function AnalyticsDetail() {
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScreenHeader title="Sip Pure Perfection" />
      <ScrollView contentContainerStyle={{ padding: 20, gap: 14, paddingBottom: 40 }}>
        <View className="bg-white rounded-2xl border border-brand-border p-4">
          <View className="flex-row items-center gap-2">
            <Users size={16} color="#0A0A0A" />
            <Text className="font-semibold">Total Viewers</Text>
          </View>
          <Text className="text-3xl font-bold mt-2">1,020,302</Text>
        </View>

        <View className="bg-white rounded-2xl border border-brand-border p-4 flex-row items-center gap-4">
          <View className="w-24 h-24 rounded-full border-[10px] border-blue-400 border-r-pink-300 border-t-pink-300" />
          <View className="flex-1 gap-2">
            <View className="flex-row items-center gap-2">
              <View className="w-3 h-3 rounded-full bg-pink-300" />
              <Text>40.5% Women</Text>
            </View>
            <View className="flex-row items-center gap-2">
              <View className="w-3 h-3 rounded-full bg-blue-400" />
              <Text>60.5% Men</Text>
            </View>
          </View>
        </View>

        <View className="bg-white rounded-2xl border border-brand-border p-4">
          <View className="flex-row items-center gap-2 mb-3">
            <MapPin size={16} color="#FF0000" />
            <Text className="font-semibold">Viewers Location</Text>
          </View>
          <View className="h-40 bg-zinc-100 rounded-xl items-center justify-center">
            <Text className="text-brand-muted">🗺️ Map</Text>
          </View>
          <View className="flex-row px-1 py-3 mt-2">
            {["Country", "State", "Views"].map((h) => (
              <Text key={h} className="flex-1 text-xs text-brand-muted">{h}</Text>
            ))}
          </View>
          {LOCS.map((l, i) => (
            <View key={i} className="flex-row px-1 py-2 border-t border-brand-border">
              <Text className="flex-1 text-sm">{l.country}</Text>
              <Text className="flex-1 text-sm">{l.state}</Text>
              <Text className="flex-1 text-sm font-semibold">{l.views}</Text>
            </View>
          ))}
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
