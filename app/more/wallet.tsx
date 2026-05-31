import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { ArrowLeftRight } from "lucide-react-native";
import { useState } from "react";
import { router } from "expo-router";
import { ScreenHeader } from "@/components/ScreenHeader";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";

function Radio({ on }: { on: boolean }) {
  return (
    <View className={`w-5 h-5 rounded-full border-2 items-center justify-center ${on ? "border-brand-red" : "border-zinc-300"}`}>
      {on && <View className="w-2.5 h-2.5 rounded-full bg-brand-red" />}
    </View>
  );
}

export default function Wallet() {
  const [bank, setBank] = useState<"a" | "b">("a");
  const [amount, setAmount] = useState("1000 php");
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScreenHeader title="Wallet" />
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16, paddingBottom: 40 }}>
        <Text className="font-semibold">Request Payout</Text>
        <View className="bg-white rounded-2xl py-5 items-center border border-brand-border">
          <Text className="text-xl font-bold">100 points = 1 Php</Text>
          <Text className="text-xs text-brand-muted mt-1">Conversion</Text>
          <View className="border-t border-brand-border w-full mt-3 pt-3 items-center">
            <Text className="text-xs text-brand-muted">With transaction/service fee of 5%</Text>
          </View>
        </View>

        <Text className="font-semibold">Available for Withdrawal</Text>
        <View className="flex-row items-center gap-2">
          <View className="flex-1 bg-white rounded-xl border border-brand-border py-3 items-center">
            <Text className="font-bold">143,431.01</Text>
            <Text className="text-xs text-brand-muted">Points</Text>
          </View>
          <ArrowLeftRight size={18} color="#FF0000" />
          <View className="flex-1 bg-white rounded-xl border border-brand-border py-3 items-center">
            <Text className="font-bold">1,434.31</Text>
            <Text className="text-xs text-brand-muted">Php</Text>
          </View>
        </View>

        <Text className="font-semibold">Withdraw</Text>
        <View className="bg-white rounded-2xl border border-brand-border">
          <Text className="px-4 py-3 font-semibold">Your Bank Accounts</Text>
          {(["a", "b"] as const).map((id) => (
            <Pressable
              key={id}
              onPress={() => setBank(id)}
              className="flex-row items-center justify-between px-4 py-3 border-t border-brand-border"
            >
              <View className="flex-row items-center gap-3">
                <View className="w-8 h-8 bg-zinc-100 rounded items-center justify-center">
                  <Text className="text-[10px] font-bold">BANK</Text>
                </View>
                <Text>Banco de Oro CA/SA, O100***</Text>
              </View>
              <Radio on={bank === id} />
            </Pressable>
          ))}
        </View>

        <FormField label="Amount to withdraw" value={amount} onChangeText={setAmount} />

        <View className="mt-2">
          <PrimaryButton label="Continue" onPress={() => router.back()} />
        </View>
      </ScrollView>
    </SafeAreaView>
  );
}
