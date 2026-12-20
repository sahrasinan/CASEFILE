import { ScrollView, View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../../constants/Colors";

const ROZETLER = [
  { id: "r1", baslik: "İlk Kanıt", aciklama: "İlk vaka kanıtını inceledin.", acik: true },
  { id: "r2", baslik: "Kayıt Tutucu", aciklama: "Dedektif notlarına çıkarım ekledin.", acik: true },
  { id: "r3", baslik: "Keskin Göz", aciklama: "İlk vakanı 80+ puanla çözdün.", acik: true },
  { id: "r4", baslik: "Usta Dedektif", aciklama: "3 kurgusal vakanın tümünü çöz.", acik: false },
];

export default function BasarilarEkrani() {
  return (
    <ScrollView style={styles.ekran} contentContainerStyle={styles.icerik}>
      <View style={styles.puanKart}>
        <Text style={styles.etiket}>TOPLAM PUAN</Text>
        <Text style={styles.puan}>240</Text>
        <Text style={styles.alt}>Seviye 2 · Araştırmacı</Text>
      </View>

      <Text style={styles.bolum}>Rozetler</Text>
      {ROZETLER.map((r) => (
        <View key={r.id} style={[styles.rozetKart, r.acik && styles.acikKart]}>
          <Ionicons
            name={r.acik ? "medal" : "lock-closed-outline"}
            size={24}
            color={r.acik ? Colors.success : Colors.secondary}
          />
          <View style={styles.rozetBilgi}>
            <Text style={styles.rozetBaslik}>{r.baslik}</Text>
            <Text style={styles.rozetAciklama}>{r.aciklama}</Text>
          </View>
        </View>
      ))}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: Colors.background },
  icerik: { padding: 16, paddingBottom: 32 },
  puanKart: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 20,
    alignItems: "center",
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  etiket: { color: Colors.accent, fontSize: 12, fontWeight: "700", letterSpacing: 1.5 },
  puan: { color: Colors.text, fontSize: 42, fontWeight: "800", marginVertical: 4 },
  alt: { color: Colors.secondary, fontSize: 14 },
  bolum: { color: Colors.text, fontSize: 17, fontWeight: "700", marginBottom: 10 },
  rozetKart: {
    flexDirection: "row",
    alignItems: "center",
    backgroundColor: Colors.card,
    borderRadius: 12,
    padding: 14,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
    gap: 12,
  },
  acikKart: { borderColor: Colors.success },
  rozetBilgi: { flex: 1 },
  rozetBaslik: { color: Colors.text, fontSize: 15, fontWeight: "700" },
  rozetAciklama: { color: Colors.secondary, fontSize: 13, marginTop: 2 },
});
