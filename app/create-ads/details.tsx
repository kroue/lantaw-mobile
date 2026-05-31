import { View, Text, ScrollView, Pressable } from "react-native";
import { SafeAreaView } from "react-native-safe-area-context";
import { useState } from "react";
import { UploadCloud } from "lucide-react-native";
import { router } from "expo-router";
import { ScreenHeader } from "@/components/ScreenHeader";
import { FormField } from "@/components/FormField";
import { PrimaryButton } from "@/components/PrimaryButton";

export default function Details() {
  const [name, setName] = useState("");
  const [desc, setDesc] = useState("");
  const [url, setUrl] = useState("");

  return (
    <SafeAreaView className="flex-1 bg-brand-gray" edges={["top"]}>
      <ScreenHeader title="Create AD" />
      <ScrollView contentContainerStyle={{ padding: 20, gap: 16 }}>
        <FormField label="AD Name" placeholder="Enter your ad name" value={name} onChangeText={setName} />
        <View>
          <View className="flex-row justify-between">
            <Text className="text-sm font-medium text-brand-black">Description</Text>
            <Text className="text-xs text-brand-muted">{desc.length}/100</Text>
          </View>
          <View className="mt-2">
            <FormField label="" placeholder="Enter description" value={desc} onChangeText={setDesc} multiline />
          </View>
        </View>
        <FormField label="URL" placeholder="Enter your URL" value={url} onChangeText={setUrl} />
        <View>
          <Text className="text-sm font-medium text-brand-black mb-2">Description</Text>
          <Pressable className="bg-white border border-dashed border-brand-border rounded-2xl items-center justify-center py-12 gap-2">
            <UploadCloud size={28} color="#9CA3AF" />
            <Text className="font-medium text-brand-black">Upload File</Text>
            <Text className="text-xs text-brand-muted">Max 25 MB, MP4</Text>
          </Pressable>
        </View>
      </ScrollView>
      <View className="p-5">
        <PrimaryButton label="Create Video AD" onPress={() => router.dismissAll()} />
      </View>
    </SafeAreaView>
  );
}
