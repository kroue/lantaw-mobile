import { View, Text, ScrollView, Image, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { Pencil, ChevronRight } from "lucide-react-native";
import { router } from "expo-router";

function Row({ label, value, action }: { label: string; value: string; action?: React.ReactNode }) {
  return (
    <View className="bg-white rounded-2xl border border-brand-border px-4 py-3 flex-row items-center justify-between">
      <View>
        <Text className="text-xs text-brand-muted">{label}</Text>
        <Text className="text-base font-medium text-brand-black mt-0.5">{value}</Text>
      </View>
      {action ?? <Pencil size={16} color="#6B7280" />}
    </View>
  );
}

export default function Profile() {
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 12 }}>
        <View className="items-center pt-2 pb-6">
          <View className="relative">
            <Image
              source={{ uri: "https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400" }}
              className="w-28 h-28 rounded-full"
            />
            <View className="absolute bottom-1 right-1 bg-white rounded-full p-1.5">
              <Pencil size={14} color="#0A0A0A" />
            </View>
          </View>
        </View>

        <Row label="Name" value="Andrew Jones" />
        <Row label="Email Address" value="andrewjones@gmail.com" />
        <Row label="Password" value="••••••••••••" />

        <Pressable
          onPress={() => router.push("/more")}
          className="bg-white rounded-2xl border border-brand-border px-4 py-3 flex-row items-center justify-between"
        >
          <View>
            <Text className="text-xs text-brand-muted">Identity Verification</Text>
            <Text className="text-base font-medium text-brand-red mt-0.5">Verified</Text>
          </View>
          <ChevronRight size={18} color="#6B7280" />
        </Pressable>

        <View className="bg-white rounded-2xl border border-brand-border px-4 py-3">
          <View className="flex-row items-center justify-between">
            <View>
              <Text className="text-xs text-brand-muted">Email Verification</Text>
              <Text className="text-base font-medium text-brand-red mt-0.5">Pending</Text>
            </View>
            <Pressable className="border border-brand-border rounded-lg px-3 py-1.5">
              <Text className="text-sm text-brand-black">Confirm</Text>
            </Pressable>
          </View>
          <Text className="text-xs text-brand-muted mt-2">
            Please click on the "Confirm" button. You will receive a link in your email with further instructions.
          </Text>
        </View>

        <Pressable onPress={() => router.push("/more")} className="mt-2 items-center">
          <Text className="text-brand-red font-semibold">More Options →</Text>
        </Pressable>
      </ScrollView>
    </SafeAreaView>
  );
}
