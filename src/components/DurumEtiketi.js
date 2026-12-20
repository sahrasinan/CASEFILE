import { View, Text, StyleSheet } from "react-native";
import { Colors } from "../constants/Colors";

const ETIKET_AYARLARI = {
  devam: { yazi: "Devam Ediyor", renk: Colors.warning },
  tamamlandi: { yazi: "Tamamlandı", renk: Colors.success },
  baslamadi: { yazi: "Başlamadı", renk: Colors.secondary },
};

export default function DurumEtiketi({ durum }) {
  const ayar = ETIKET_AYARLARI[durum] || ETIKET_AYARLARI.baslamadi;
  return (
    <View style={[styles.etiket, { borderColor: ayar.renk }]}>
      <Text style={[styles.yazi, { color: ayar.renk }]}>{ayar.yazi}</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  etiket: {
    borderWidth: 1,
    borderRadius: 6,
    paddingHorizontal: 8,
    paddingVertical: 3,
    alignSelf: "flex-start",
  },
  yazi: {
    fontSize: 12,
    fontWeight: "600",
  },
});
