import { useState } from "react";
import { ScrollView, View, Text, Pressable, StyleSheet } from "react-native";
import { useLocalSearchParams, Stack } from "expo-router";
import { Colors } from "../../constants/Colors";
import { VAKALAR } from "../../data/vakalar";
import { KARAKTERLER } from "../../data/karakterler";
import { KANITLAR } from "../../data/kanitlar";
import KanitKarti from "../../components/KanitKarti";
import KarakterKarti from "../../components/KarakterKarti";
import CustomButton from "../../components/CustomButton";

export default function VakaDetay() {
  const { id } = useLocalSearchParams();
  const vaka = VAKALAR.find((v) => v.id === id);

  const [incelenenler, setIncelenenler] = useState([]);
  const [seciliSorumlu, setSeciliSorumlu] = useState(null);
  const [sonuc, setSonuc] = useState(null);

  if (!vaka) {
    return (
      <View style={styles.merkez}>
        <Text style={styles.hata}>Vaka bulunamadı.</Text>
      </View>
    );
  }

  const karakterler = KARAKTERLER.filter((k) => k.caseId === vaka.id);
  const kanitlar = KANITLAR.filter((e) => e.caseId === vaka.id);
  const ilerleme = kanitlar.length
    ? Math.round((incelenenler.length / kanitlar.length) * 100)
    : 0;

  const kanitToggle = (kanitId) => {
    setIncelenenler((prev) =>
      prev.includes(kanitId) ? prev.filter((x) => x !== kanitId) : [...prev, kanitId]
    );
  };

  const teoriGonder = () => {
    if (!seciliSorumlu) return;
    const dogruKarakter = seciliSorumlu === vaka.cozum.sorumluId ? 40 : 0;
    const kanitPuan = Math.min(30, Math.round((incelenenler.length / Math.max(1, kanitlar.length)) * 30));
    const nedenPuan = dogruKarakter > 0 ? 20 : 10;
    const verimlilik = 10;
    const toplam = dogruKarakter + kanitPuan + nedenPuan + verimlilik;
    setSonuc({
      dogru: dogruKarakter > 0,
      puan: toplam,
      aciklama: vaka.cozum.aciklama,
    });
  };

  return (
    <ScrollView style={styles.ekran} contentContainerStyle={styles.icerik}>
      <Stack.Screen options={{ title: vaka.kod }} />

      <View style={styles.kart}>
        <Text style={styles.kod}>{vaka.kod} · {vaka.yer}</Text>
        <Text style={styles.baslik}>{vaka.baslik}</Text>
        <Text style={styles.ozet}>{vaka.ozet}</Text>
        <Text style={styles.ilerleme}>İncelenen Kanıt: {incelenenler.length}/{kanitlar.length} (%{ilerleme})</Text>
      </View>

      <Text style={styles.bolum}>Kanıtlar</Text>
      {kanitlar.map((k) => (
        <KanitKarti
          key={k.id}
          kanit={k}
          incelendi={incelenenler.includes(k.id)}
          onToggle={kanitToggle}
        />
      ))}

      <Text style={styles.bolum}>Şüpheliler ve İfadeler</Text>
      {karakterler.map((c) => (
        <KarakterKarti key={c.id} karakter={c} />
      ))}

      <View style={styles.kart}>
        <Text style={styles.bolumKucuk}>Teori Oluştur: Sorumlu Kim?</Text>
        {karakterler.map((c) => {
          const secili = seciliSorumlu === c.id;
          return (
            <Pressable
              key={c.id}
              onPress={() => setSeciliSorumlu(c.id)}
              accessibilityRole="button"
              accessibilityLabel={`${c.isim} adlı şüpheliyi seç`}
              style={[styles.secimSatir, secili && styles.seciliSatir]}
            >
              <Text style={styles.secimYazi}>{c.isim} — {c.rol}</Text>
            </Pressable>
          );
        })}
        <View style={styles.btnBosluk}>
          <CustomButton title="Teoriyi Gönder" onPress={teoriGonder} />
        </View>
      </View>

      {sonuc && (
        <View style={[styles.kart, { borderColor: sonuc.dogru ? Colors.success : Colors.accent }]}>
          <Text style={styles.sonucBaslik}>
            {sonuc.dogru ? "Doğru Teori!" : "Yeniden İncele"} · {sonuc.puan}/100 Puan
          </Text>
          <Text style={styles.ozet}>{sonuc.aciklama}</Text>
        </View>
      )}
    </ScrollView>
  );
}

const styles = StyleSheet.create({
  ekran: { flex: 1, backgroundColor: Colors.background },
  icerik: { padding: 16, paddingBottom: 36 },
  merkez: { flex: 1, justifyContent: "center", alignItems: "center", backgroundColor: Colors.background },
  hata: { color: Colors.text, fontSize: 16 },
  kart: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 16,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  kod: { color: Colors.accent, fontSize: 12, fontWeight: "700", marginBottom: 6 },
  baslik: { color: Colors.text, fontSize: 23, fontWeight: "800", marginBottom: 8 },
  ozet: { color: Colors.secondary, fontSize: 14, lineHeight: 20 },
  ilerleme: { color: Colors.success, fontSize: 13, fontWeight: "700", marginTop: 10 },
  bolum: { color: Colors.text, fontSize: 17, fontWeight: "700", marginBottom: 10, marginTop: 4 },
  bolumKucuk: { color: Colors.text, fontSize: 16, fontWeight: "700", marginBottom: 10 },
  secimSatir: {
    backgroundColor: Colors.cardAlt,
    borderRadius: 8,
    padding: 12,
    marginBottom: 8,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  seciliSatir: {
    borderColor: Colors.accent,
    backgroundColor: Colors.accentSoft,
  },
  secimYazi: { color: Colors.text, fontSize: 14, fontWeight: "600" },
  btnBosluk: { marginTop: 8 },
  sonucBaslik: { color: Colors.text, fontSize: 16, fontWeight: "800", marginBottom: 6 },
});
