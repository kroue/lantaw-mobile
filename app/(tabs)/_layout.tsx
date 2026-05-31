import { Tabs } from "expo-router";
import { View } from "react-native";
import { Home, Video, Plus, Gift, User } from "lucide-react-native";

export default function TabsLayout() {
  return (
    <Tabs
      screenOptions={{
        headerShown: false,
        tabBarShowLabel: false,
        tabBarStyle: {
          backgroundColor: "#000000",
          borderTopWidth: 0,
          height: 54,
          paddingTop: 12,
          paddingBottom: 12,
          paddingHorizontal: 24,
          justifyContent: "space-between",
          alignItems: "center",
          position: "absolute",
          left: 0,
          right: 0,
          bottom: 0,
          borderTopLeftRadius: 12,
          borderTopRightRadius: 12,
        },
        tabBarActiveTintColor: "#FFFFFF",
        tabBarInactiveTintColor: "#6B7280",
      }}
    >
      <Tabs.Screen
        name="index"
        options={{ tabBarIcon: ({ color }) => <Home color={color} size={24} /> }}
      />
      <Tabs.Screen
        name="ads"
        options={{ tabBarIcon: ({ color }) => <Video color={color} size={24} /> }}
      />
      <Tabs.Screen
        name="create"
        options={{
          tabBarIcon: ({ color }) => (
            <View
              style={{
                width: 30,
                height: 30,
                borderWidth: 2,
                borderColor: "#FFFFFF",
                borderRadius: 10,
                alignItems: "center",
                justifyContent: "center",
              }}
            >
              <Plus color={color} size={18} />
            </View>
          ),
        }}
      />
      <Tabs.Screen
        name="rewards"
        options={{ tabBarIcon: ({ color }) => <Gift color={color} size={24} /> }}
      />
      <Tabs.Screen
        name="profile"
        options={{ tabBarIcon: ({ color }) => <User color={color} size={24} /> }}
      />
    </Tabs>
  );
}
