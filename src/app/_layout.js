import { Stack } from "expo-router";
import { StatusBar } from "expo-status-bar";
import { Colors } from "../constants/Colors";

// KÖK DÜZEN: Stack (yığın). Sekmeler grubu ve dinamik vaka detayı bu yığının içinde.
export default function RootLayout() {
  return (
    <>
      <StatusBar style="light" />
      <Stack
        screenOptions={{
          headerStyle: { backgroundColor: Colors.card },
          headerTintColor: Colors.text,
          contentStyle: { backgroundColor: Colors.background },
        }}
      >
        <Stack.Screen name="(tabs)" options={{ headerShown: false }} />
        <Stack.Screen name="vaka/[id]" options={{ title: "Vaka Dosyası" }} />
      </Stack>
    </>
  );
}
