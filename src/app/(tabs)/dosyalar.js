import { useState } from "react";
import { View, Text, Pressable, FlatList, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../../constants/Colors";
import { VAKALAR } from "../../data/vakalar";
import VakaKarti from "../../components/VakaKarti";

const FILTRELER = ["Tümü", "Kolay", "Orta", "Zor"];

export default function DosyalarEkrani() {
  const router = useRouter();
  const [seciliFiltre, setSeciliFiltre] = useState("Tümü");

  const filtrelenmis =
    seciliFiltre === "Tümü"
      ? VAKALAR
      : VAKALAR.filter((v) => v.zorluk === seciliFiltre);

  return (
    <View style={styles.ekran}>
      <View style={styles.filtreSatiri}>
        {FILTRELER.map((f) => {
          const aktif = seciliFiltre === f;
          return (
            <Pressable
              key={f}
              onPress={() => setSeciliFiltre(f)}
              accessibilityRole="button"
              accessibilityLabel={`${f} zorluk filtresi`}
              style={[styles.filtreBtn, aktif && styles.aktifFiltre]}
            >
              <Text style={[styles.filtreYazi, aktif && styles.aktifYazi]}>{f}</Text>
            </Pressable>
          );
        })}
      </View>

      <FlatList
        data={filtrelenmis}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <VakaKarti vaka={item} onPress={(v) => router.push(`/vaka/${v.id}`)} />
        )}
        contentContainerStyle={styles.liste}
        ListEmptyComponent={<Text style={styles.bos}>Bu filtrede vaka bulunamadı.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: Colors.background, padding: 16 },
  filtreSatiri: { flexDirection: "row", gap: 8, marginBottom: 14 },
  filtreBtn: {
    paddingVertical: 7,
    paddingHorizontal: 14,
    borderRadius: 20,
    backgroundColor: Colors.card,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  aktifFiltre: {
    backgroundColor: Colors.accent,
    borderColor: Colors.accent,
  },
  filtreYazi: { color: Colors.secondary, fontSize: 13, fontWeight: "600" },
  aktifYazi: { color: Colors.text },
  liste: { paddingBottom: 24 },
  bos: { color: Colors.secondary, textAlign: "center", marginTop: 32 },
});
