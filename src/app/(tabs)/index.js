import { ScrollView, View, Text, StyleSheet } from "react-native";
import { useRouter } from "expo-router";
import { Colors } from "../../constants/Colors";
import { VAKALAR } from "../../data/vakalar";
import VakaKarti from "../../components/VakaKarti";
import CustomButton from "../../components/CustomButton";

export default function AnaSayfa() {
  const router = useRouter();
  const devamEden = VAKALAR.find((v) => v.durum === "devam") || VAKALAR[0];
  const tamamlananSayisi = VAKALAR.filter((v) => v.durum === "tamamlandi").length;

  const vakaAc = (vaka) => {
    router.push(`/vaka/${vaka.id}`);
  };

  return (
    <ScrollView style={styles.ekran} contentContainerStyle={styles.icerik}>
      <View style={styles.hero}>
        <Text style={styles.marka}>CASEFILE</Text>
        <Text style={styles.selam}>Merhaba Dedektif</Text>
        <Text style={styles.aciklama}>
          Kanıtları incele, ifadelerdeki çelişkileri yakala ve kendi teorini oluştur.
        </Text>
        <View style={styles.ozetSatiri}>
          <View style={styles.statKutu}>
            <Text style={styles.statSayi}>{VAKALAR.length}</Text>
            <Text style={styles.statEtiket}>Toplam Dosya</Text>
          </View>
          <View style={styles.statKutu}>
            <Text style={styles.statSayi}>{tamamlananSayisi}</Text>
            <Text style={styles.statEtiket}>Çözülen</Text>
          </View>
          <View style={styles.statKutu}>
            <Text style={styles.statSayi}>Seviye 2</Text>
            <Text style={styles.statEtiket}>Dedektif</Text>
          </View>
        </View>
      </View>

      <Text style={styles.bolumBaslik}>Devam Eden Vaka</Text>
      <VakaKarti vaka={devamEden} onPress={vakaAc} />

      <CustomButton
        title="Tüm Dosyaları Keşfet"
        onPress={() => router.push("/dosyalar")}
        accessibilityLabel="Tüm vaka dosyalarını görüntüle"
      />
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: Colors.background },
  icerik: { padding: 16, paddingBottom: 32 },
  hero: {
    backgroundColor: Colors.card,
    borderRadius: 16,
    padding: 18,
    marginBottom: 20,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  marka: {
    color: Colors.accent,
    fontSize: 13,
    fontWeight: "800",
    letterSpacing: 3,
    marginBottom: 6,
  },
  selam: {
    color: Colors.text,
    fontSize: 26,
    fontWeight: "800",
    marginBottom: 6,
  },
  aciklama: {
    color: Colors.secondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 16,
  },
  ozetSatiri: {
    flexDirection: "row",
    gap: 10,
  },
  statKutu: {
    flex: 1,
    backgroundColor: Colors.cardAlt,
    borderRadius: 10,
    paddingVertical: 10,
    alignItems: "center",
    borderWidth: 1,
    borderColor: Colors.border,
  },
  statSayi: {
    color: Colors.text,
    fontSize: 16,
    fontWeight: "700",
  },
  statEtiket: {
    color: Colors.secondary,
    fontSize: 12,
    marginTop: 2,
  },
  bolumBaslik: {
    color: Colors.text,
    fontSize: 17,
    fontWeight: "700",
    marginBottom: 10,
  },
});
