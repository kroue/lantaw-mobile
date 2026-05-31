import { View, Text, Pressable, ScrollView } from "react-native";
import { router } from "expo-router";
import { useState } from "react";
import { Mail, Check } from "lucide-react-native";
import { AuthHero } from "@/components/AuthHero";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function Login() {
  const [email, setEmail] = useState("andrewjohnson@gmail.com");
  const [password, setPassword] = useState("password");
  const [remember, setRemember] = useState(true);

  return (
    <ScrollView className="flex-1 bg-brand-gray" contentContainerStyle={{ flexGrow: 1 }}>
      <AuthHero />
      <View className="flex-1 -mt-6 bg-brand-gray rounded-t-3xl px-6 pt-6 pb-10 gap-5">
        <View>
          <Text className="text-2xl font-bold text-brand-black">Log In</Text>
          <Text className="text-sm text-brand-muted mt-1">
            Welcome Back! Let's Log In and lorem ipsum!
          </Text>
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

        <View className="flex-row items-center justify-between">
          <Pressable onPress={() => setRemember((r) => !r)} className="flex-row items-center gap-2">
            <View
              className={`w-5 h-5 rounded items-center justify-center ${
                remember ? "bg-brand-red" : "border border-brand-border bg-white"
              }`}
            >
              {remember && <Check size={14} color="#fff" />}
            </View>
            <Text className="text-sm text-brand-black">Remember Me</Text>
          </Pressable>
          <Pressable>
            <Text className="text-sm text-brand-red font-medium">Forgot Password</Text>
          </Pressable>
        </View>

        <View className="mt-4">
          <PrimaryButton label="Log In" onPress={() => router.replace("/(tabs)")} />
        </View>

        <View className="flex-row justify-center gap-1">
          <Text className="text-sm text-brand-muted">Don't have an account?</Text>
          <Pressable onPress={() => router.replace("/auth/signup")}>
            <Text className="text-sm font-semibold text-brand-black">Sign Up</Text>
          </Pressable>
        </View>
      </View>
    </ScrollView>
  );
}
