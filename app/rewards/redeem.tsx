import { View, ScrollView } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { router } from "expo-router";
import { ScreenHeader } from "@/components/ScreenHeader";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function Redeem() {
  const [name, setName] = useState("");
  const [address, setAddress] = useState("");
  const [contact, setContact] = useState("");
  const [pw, setPw] = useState("");
  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScreenHeader title="Redeem Rewards" />
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <FormField label="Complete Name" placeholder="Enter your name" value={name} onChangeText={setName} />
        <FormField label="Complete Address" placeholder="Enter your address" value={address} onChangeText={setAddress} multiline />
        <FormField label="Contact No." placeholder="Enter your easily available number" value={contact} onChangeText={setContact} keyboardType="numeric" />
        <FormField label="Password" placeholder="Enter your password" value={pw} onChangeText={setPw} secure />
      </ScrollView>
      <View className="p-5">
        <PrimaryButton label="Redeem Now" onPress={() => router.dismissAll()} />
      </View>
    </SafeAreaView>
  );
}
