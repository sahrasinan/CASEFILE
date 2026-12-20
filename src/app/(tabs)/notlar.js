import { useState } from "react";
import { View, Text, TextInput, Pressable, FlatList, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/Colors";

const BASLANGIC_NOTLAR = [
  { id: "n1", vaka: "CASEFILE #001", metin: "Kırık masa saati 22:15'te durmuş. Elektrik kesintisi 22:10'da başlamış." },
  { id: "n2", vaka: "CASEFILE #001", metin: "Selin bahçede olduğunu söyledi ama çay fincanında taze arşiv mürekkebi var." },
];

export default function NotlarEkrani() {
  const [notlar, setNotlar] = useState(BASLANGIC_NOTLAR);
  const [yeniNot, setYeniNot] = useState("");

  const ekle = () => {
    const metin = yeniNot.trim();
    if (!metin) return;
    setNotlar([{ id: Date.now().toString(), vaka: "Genel Not", metin }, ...notlar]);
    setYeniNot("");
  };

  const sil = (id) => {
    setNotlar(notlar.filter((n) => n.id !== id));
  };

  return (
    <View style={styles.ekran}>
      <View style={styles.girisSatiri}>
        <TextInput
          style={styles.input}
          placeholder="Yeni dedektif notu ekle..."
          placeholderTextColor={Colors.secondary}
          value={yeniNot}
          onChangeText={setYeniNot}
          onSubmitEditing={ekle}
        />
        <Pressable
          style={styles.ekleBtn}
          onPress={ekle}
          accessibilityRole="button"
          accessibilityLabel="Not ekle"
        >
          <Ionicons name="add" size={22} color={Colors.text} />
        </Pressable>
      </View>

      <FlatList
        data={notlar}
        keyExtractor={(item) => item.id}
        renderItem={({ item }) => (
          <View style={styles.notKart}>
            <View style={styles.notUst}>
              <Text style={styles.vakaEtiket}>{item.vaka}</Text>
              <Pressable
                onPress={() => sil(item.id)}
                accessibilityRole="button"
                accessibilityLabel="Notu sil"
              >
                <Ionicons name="trash-outline" size={18} color={Colors.secondary} />
              </Pressable>
            </View>
            <Text style={styles.notMetin}>{item.metin}</Text>
          </View>
        )}
        ListEmptyComponent={<Text style={styles.bos}>Henüz not eklenmedi.</Text>}
      />
    </View>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: Colors.background, padding: 16 },
  girisSatiri: { flexDirection: "row", gap: 8, marginBottom: 14 },
  input: {
    flex: 1,
    backgroundColor: Colors.card,
    color: Colors.text,
    borderWidth: 1,
    borderColor: Colors.border,
    borderRadius: 10,
    paddingHorizontal: 14,
    height: 46,
    fontSize: 15,
  },
  ekleBtn: {
    backgroundColor: Colors.accent,
    width: 46,
    height: 46,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  notKart: {
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  notUst: { flexDirection: "row", justifyContent: "space-between", marginBottom: 6 },
  vakaEtiket: { color: Colors.accent, fontSize: 12, fontWeight: "700" },
  notMetin: { color: Colors.text, fontSize: 14, lineHeight: 20 },
  bos: { color: Colors.secondary, textAlign: "center", marginTop: 32 },
});
