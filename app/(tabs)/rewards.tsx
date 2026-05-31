import { View, Text, ScrollView, Image, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Star } from "lucide-react-native";
import { router } from "expo-router";

const REWARDS = [
  {
    id: "speaker",
    title: "Bluetooth Speaker",
    subtitle: "Portable, high-quality sound",
    points: "100,000",
    image: "https://images.unsplash.com/photo-1608043152269-423dbba4e7e1?w=400",
    brand: "JBL",
  },
  {
    id: "fitness",
    title: "Fitness Tracker",
    subtitle: "Monitors heart rate and steps",
    points: "100,000",
    image: "https://images.unsplash.com/photo-1575311373937-040b8e1fd5b6?w=400",
    brand: "fitbit",
  },
  {
    id: "kindle",
    title: "Kindle E-book Reader",
    subtitle: "8GB storage, glare-free display",
    points: "100,000",
    image: "https://images.unsplash.com/photo-1592434134753-a70baf7979d5?w=400",
    brand: "amazon",
  },
];

export default function Rewards() {
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 16 }}>
        <Text className="text-2xl font-bold text-brand-black">Rewards</Text>

        <View className="bg-white rounded-2xl p-4">
          <View className="flex-row items-center justify-between">
            <View className="flex-row items-center gap-3">
              <View className="w-10 h-10 rounded-full bg-yellow-100 items-center justify-center">
                <Star size={20} color="#EAB308" fill="#EAB308" />
              </View>
              <View>
                <Text className="text-xl font-bold text-brand-black">143,431.01</Text>
                <Text className="text-xs text-brand-muted">Total Points</Text>
              </View>
            </View>
            <Pressable className="border border-brand-border rounded-lg px-3 py-1.5">
              <Text className="text-sm text-brand-black">History</Text>
            </Pressable>
          </View>
          <Text className="text-xs text-brand-muted mt-3">Last Updated: 18 May 2024</Text>
        </View>

        <Text className="text-lg font-bold text-brand-black">All Rewards</Text>

        {REWARDS.map((r) => (
          <Pressable
            key={r.id}
            onPress={() => router.push({ pathname: "/rewards/[id]", params: { id: r.id } })}
            className="bg-white rounded-2xl p-3 flex-row items-center gap-3"
          >
            <Image source={{ uri: r.image }} className="w-20 h-20 rounded-xl" />
            <View className="flex-1">
              <Text className="font-semibold text-brand-black">{r.title}</Text>
              <Text className="text-xs text-brand-muted mt-0.5">{r.subtitle}</Text>
              <Text className="font-bold text-brand-black mt-2">{r.points} points</Text>
            </View>
            <View className="bg-zinc-100 rounded px-2 py-1">
              <Text className="text-xs font-semibold">{r.brand}</Text>
            </View>
          </Pressable>
        ))}
      </ScrollView>
    </SafeAreaView>
  );
}
