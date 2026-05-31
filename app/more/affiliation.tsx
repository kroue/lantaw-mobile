import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Copy } from "lucide-react-native";
import { ScreenHeader } from "@/components/ScreenHeader";

const ROWS = [
  { id: "3309874", date: "2-17-2024", flag: "🇨🇦", ads: 8, comm: "1,700.00php" },
  { id: "3309874", date: "2-17-2024", flag: "🇩🇪", ads: 4, comm: "1,700.00php" },
  { id: "3309874", date: "2-17-2024", flag: "🇮🇳", ads: 10, comm: "1,700.00php" },
  { id: "3309874", date: "2-17-2024", flag: "🇮🇹", ads: 18, comm: "1,700.00php" },
  { id: "3309874", date: "2-17-2024", flag: "🇿🇦", ads: 2, comm: "1,700.00php" },
  { id: "3309874", date: "2-17-2024", flag: "🇫🇷", ads: 1, comm: "1,700.00php" },
];

export default function Affiliation() {
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScreenHeader title="Affiliation" />
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 40 }}>
        <View>
          <Text className="font-semibold mb-2">Affiliate List</Text>
          <View className="bg-white rounded-2xl overflow-hidden">
            <View className="flex-row px-3 py-2 bg-zinc-50">
              {["User ID", "Registered", "Country", "ADs", "Commission"].map((h) => (
                <Text key={h} className="flex-1 text-[11px] text-brand-muted">{h}</Text>
              ))}
            </View>
            {ROWS.map((r, i) => (
              <View key={i} className="flex-row px-3 py-3 border-t border-brand-border items-center">
                <Text className="flex-1 text-xs">{r.id}</Text>
                <Text className="flex-1 text-xs">{r.date}</Text>
                <Text className="flex-1 text-base">{r.flag}</Text>
                <Text className="flex-1 text-xs">{r.ads}</Text>
                <Text className="flex-1 text-xs">{r.comm}</Text>
              </View>
            ))}
          </View>
        </View>

        <View>
          <Text className="font-semibold mb-2">Geo Locations</Text>
          <View className="bg-white rounded-2xl h-44 items-center justify-center">
            <Text className="text-brand-muted">🌍 World map</Text>
          </View>
        </View>

        <View>
          <Text className="font-semibold mb-2">Your Referral Code</Text>
          <View className="bg-white rounded-2xl px-4 py-4 flex-row items-center justify-between border border-brand-border">
            <Text className="text-lg font-bold tracking-wider">2362873</Text>
            <Pressable className="flex-row items-center gap-1">
              <Copy size={16} color="#FF0000" />
              <Text className="text-brand-red font-semibold">Copy</Text>
            </Pressable>
          </View>
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
