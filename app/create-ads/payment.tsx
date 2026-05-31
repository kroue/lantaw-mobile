import { View, Text, ScrollView, Pressable, TextInput } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ChevronRight, Video, CreditCard } from "lucide-react-native";
import { router } from "expo-router";
import { useState } from "react";
import { ScreenHeader } from "@/components/ScreenHeader";
import { PrimaryButton } from "@/components/PrimaryButton";

function Radio({ on }: { on: boolean }) {
  return (
    <View className={`w-5 h-5 rounded-full border-2 items-center justify-center ${on ? "border-brand-red" : "border-zinc-300"}`}>
      {on && <View className="w-2.5 h-2.5 rounded-full bg-brand-red" />}
    </View>
  );
}

export default function Payment() {
  const [selected, setSelected] = useState<"visa" | "mc" | "pp">("visa");
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScreenHeader title="Payment Methods" />
      <ScrollView contentContainerStyle={{ padding: 20, paddingBottom: 40, gap: 14 }}>
        <View className="bg-white rounded-2xl">
          <View className="flex-row justify-between items-center px-4 py-3 border-b border-brand-border">
            <Text className="font-semibold">Selected Plans</Text>
            <Pressable><Text className="text-brand-red font-semibold">Change</Text></Pressable>
          </View>
          <View className="flex-row items-center justify-between px-4 py-3">
            <View className="flex-row items-center gap-2">
              <Video size={18} color="#0A0A0A" />
              <Text className="font-semibold">Video ADS</Text>
            </View>
            <Text className="text-brand-muted">10 secs</Text>
          </View>
        </View>

        <View className="bg-white rounded-2xl">
          <Text className="font-semibold px-4 pt-3">Your Cards</Text>
          <Pressable
            onPress={() => router.push("/create-ads/add-card")}
            className="flex-row items-center justify-between px-4 py-3"
          >
            <View className="flex-row items-center gap-3">
              <CreditCard size={18} color="#0A0A0A" />
              <Text>Add Credit or debit cards</Text>
            </View>
            <ChevronRight size={18} color="#6B7280" />
          </Pressable>
          {[
            { id: "visa", label: "Bank Name", num: "**** **** **** 6983" },
            { id: "mc", label: "Bank Name", num: "**** **** **** 6983" },
          ].map((c) => (
            <Pressable
              key={c.id}
              onPress={() => setSelected(c.id as "visa" | "mc")}
              className="flex-row items-center justify-between px-4 py-3 border-t border-brand-border"
            >
              <View className="flex-row items-center gap-3">
                <View className="w-10 h-6 bg-zinc-100 rounded items-center justify-center">
                  <Text className="text-[10px] font-bold">{c.id === "visa" ? "VISA" : "MC"}</Text>
                </View>
                <Text className="font-medium">{c.label} <Text className="text-brand-muted">{c.num}</Text></Text>
              </View>
              <Radio on={selected === c.id} />
            </Pressable>
          ))}
        </View>

        <View className="bg-white rounded-2xl">
          <Text className="font-semibold px-4 pt-3 pb-2">Other Payment Methods</Text>
          <Pressable
            onPress={() => setSelected("pp")}
            className="flex-row items-center justify-between px-4 py-3 border-t border-brand-border"
          >
            <View className="flex-row items-center gap-3">
              <Text className="text-blue-600 font-bold">PayPal</Text>
            </View>
            <Radio on={selected === "pp"} />
          </Pressable>
        </View>

        <View className="gap-2">
          <Text className="font-semibold">Apply Coupon</Text>
          <View className="flex-row items-center bg-white rounded-xl border border-brand-border px-4 h-12">
            <TextInput placeholder="Type coupon code here" placeholderTextColor="#9CA3AF" className="flex-1" />
            <Pressable className="bg-zinc-100 px-3 py-1 rounded"><Text>Apply</Text></Pressable>
          </View>
        </View>

        <View className="mt-4">
          <PrimaryButton label="Continue" variant="ghost" onPress={() => router.push("/create-ads/details")} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
