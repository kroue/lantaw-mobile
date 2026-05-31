import { View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { router } from "expo-router";
import { ScreenHeader } from "@/components/ScreenHeader";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function AddCard() {
  const [name, setName] = useState("Andrew Jones");
  const [num, setNum] = useState("");
  const [exp, setExp] = useState("");
  const [cvv, setCvv] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScreenHeader title="Add New Card" />
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <FormField label="Name on Card" value={name} onChangeText={setName} />
        <FormField label="Card Number" placeholder="**** **** **** ****" value={num} onChangeText={setNum} keyboardType="numeric" />
        <View className="flex-row gap-3">
          <View className="flex-1"><FormField label="Expiration" placeholder="MM/YY" value={exp} onChangeText={setExp} /></View>
          <View className="flex-1"><FormField label="CVV" placeholder="" value={cvv} onChangeText={setCvv} keyboardType="numeric" secure /></View>
        </View>
      </ScrollView>
      <View className="p-5">
        <PrimaryButton label="Add Card" onPress={() => router.back()} />
      </View>
    </SafeAreaView>
  );
}
