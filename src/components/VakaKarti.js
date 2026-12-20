import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../constants/Colors";
import DurumEtiketi from "./DurumEtiketi";

export default function VakaKarti({ vaka, onPress }) {
  return (
    <Pressable
      onPress={() => onPress(vaka)}
      accessibilityRole="button"
      accessibilityLabel={`${vaka.kod} ${vaka.baslik} vakasını aç`}
      style={({ pressed }) => [styles.kart, pressed && styles.basili]}
    >
      <View style={styles.ustSatir}>
        <Text style={styles.kod}>{vaka.kod}</Text>
        <DurumEtiketi durum={vaka.durum} />
      </View>
      <Text style={styles.baslik}>{vaka.baslik}</Text>
      <Text style={styles.ozet} numberOfLines={2}>
        {vaka.ozet}
      </Text>
      <View style={styles.altSatir}>
        <View style={styles.meta}>
          <Ionicons name="shield-outline" size={14} color={Colors.secondary} />
          <Text style={styles.metaYazi}>{vaka.zorluk}</Text>
          <Ionicons name="time-outline" size={14} color={Colors.secondary} style={styles.bosluk} />
          <Text style={styles.metaYazi}>{vaka.sure}</Text>
        </View>
        <Ionicons name="chevron-forward" size={18} color={Colors.accent} />
      </View>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  kart: {
    backgroundColor: Colors.card,
    borderRadius: 14,
    padding: 16,
    marginBottom: 12,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  basili: {
    borderColor: Colors.accent,
  },
  ustSatir: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 8,
  },
  kod: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: "700",
    letterSpacing: 1,
  },
  baslik: {
    color: Colors.text,
    fontSize: 19,
    fontWeight: "700",
    marginBottom: 6,
  },
  ozet: {
    color: Colors.secondary,
    fontSize: 14,
    lineHeight: 20,
    marginBottom: 12,
  },
  altSatir: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
  },
  meta: {
    flexDirection: "row",
    alignItems: "center",
  },
  metaYazi: {
    color: Colors.secondary,
    fontSize: 13,
    marginLeft: 5,
  },
  bosluk: {
    marginLeft: 14,
  },
});
