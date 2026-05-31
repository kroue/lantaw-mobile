import { View, Text, Pressable, ScrollView } from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { Mail } from "lucide-react-native";
import { AuthHero } from "@/components/AuthHero";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function SignUp() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [name, setName] = useState("");
  const [ref, setRef] = useState("");

  return (
    <ScrollView className="flex-1 bg-brand-gray" contentContainerStyle={{ flexGrow: 1 }}>
      <AuthHero />
      <View className="flex-1 -mt-6 bg-brand-gray rounded-t-3xl px-6 pt-6 pb-10 gap-5">
        <View>
          <Text className="text-2xl font-bold text-brand-black">Sign Up</Text>
          <Text className="text-sm text-brand-muted mt-1">Let's create your account!</Text>
        </View>
        <FormField
          label="Email"
          placeholder="Enter your Email Id"
          value={email}
          onChangeText={setEmail}
          keyboardType="email-address"
          right={<Mail size={18} color="#9CA3AF" />}
        />
        <FormField label="Password" placeholder="Enter your Password" value={password} onChangeText={setPassword} secure />
        <FormField label="Full Name" placeholder="Enter your Full Name" value={name} onChangeText={setName} />
        <FormField label="Referral Code" placeholder="Enter your Referral Code" value={ref} onChangeText={setRef} />

        <View className="mt-2">
          <PrimaryButton label="Sign Up" onPress={() => router.replace("/(tabs)")} />
        </View>

        <View className="flex-row justify-center gap-1">
          <Text className="text-sm text-brand-muted">Don't have an account?</Text>
          <Pressable onPress={() => router.replace("/auth/login")}>
            <Text className="text-sm font-semibold text-brand-black">Sign Up</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
