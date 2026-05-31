import { View, Text } from "react-native";
import { Eye } from "lucide-react-native";

export function Brand({ light = false }: { light?: boolean }) {
  const color = light ? "#fff" : "#0A0A0A";
  return (
    <View className="flex-row items-center gap-2">
      <Eye size={18} color={color} />
      <Text style={{ color }} className="text-base font-bold tracking-widest">
        LANTAW
      </Text>
    </View>
  );
}

export function Tagline({ light = false }: { light?: boolean }) {
  const base = light ? "text-white" : "text-brand-black";
  return (
    <Text className={`text-sm ${base}`}>
      Unleash Your <Text className="text-brand-red font-semibold">Advertising</Text> Potential
    </Text>
  );
}
