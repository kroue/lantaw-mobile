import { View, Text, ScrollView, Pressable, Image } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Users, Wallet, BarChart3 } from "lucide-react-native";
import { router } from "expo-router";
import { ScreenHeader } from "@/components/ScreenHeader";
import { Brand } from "@/components/Brand";

const TX = [
  { id: "1", name: "Stride Sports", date: "3 June, 6:22 PM", amount: "10,000", color: "bg-red-100" },
  { id: "2", name: "Brewed Bliss", date: "1 June, 9:40 AM", amount: "10,000", color: "bg-orange-100" },
  { id: "3", name: "Incognito", date: "31 May, 11:23 AM", amount: "10,000", color: "bg-zinc-200" },
];

export default function More() {
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScreenHeader title="More Options" />
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 40 }}>
        <View className="bg-white rounded-2xl p-5 overflow-hidden">
          <View className="flex-row items-center justify-between">
            <Text className="text-2xl font-bold text-brand-black">143,431.01</Text>
            <Brand />
          </View>
          <Text className="text-xs text-brand-muted mt-1">Your Points</Text>
          <View className="flex-row justify-between items-end mt-8">
            <Text className="font-medium text-brand-black">Andrew Jones</Text>
            <Text className="text-xs text-brand-muted">Valid Till: 02/30</Text>
          </View>
        </View>

        <Text className="font-semibold text-brand-black">Other Settings</Text>
        <View className="flex-row gap-3">
          {[
            { icon: Users, label: "Affiliation", path: "/more/affiliation" as const },
            { icon: Wallet, label: "Wallet", path: "/more/wallet" as const },
            { icon: BarChart3, label: "Analytics", path: "/analytics" as const },
          ].map((it) => (
            <Pressable
              key={it.label}
              onPress={() => router.push(it.path)}
              className="flex-1 bg-white rounded-2xl border border-brand-border items-center py-4 gap-2"
            >
              <it.icon size={22} color="#FF0000" />
              <Text className="text-xs text-brand-red font-semibold">{it.label}</Text>
            </Pressable>
          ))}
        </View>

        <Text className="font-semibold text-brand-black mt-2">Recent Point Transactions</Text>
        {TX.map((t) => (
          <View key={t.id} className="bg-white rounded-2xl px-4 py-3 flex-row items-center gap-3">
            <View className={`w-10 h-10 rounded-full ${t.color} items-center justify-center`}>
              <Text className="font-bold">{t.name[0]}</Text>
            </View>
            <View className="flex-1">
              <Text className="font-semibold text-brand-black">{t.name}</Text>
              <Text className="text-xs text-brand-muted mt-0.5">{t.date}</Text>
            </View>
            <Text className="font-semibold text-brand-black">{t.amount}</Text>
          </View>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
