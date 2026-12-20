import { View, Text, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../constants/Colors";

export default function KarakterKarti({ karakter }) {
  return (
    <View style={styles.kart}>
      <View style={styles.baslikSatiri}>
        <View style={styles.avatar}>
          <Ionicons name="person-outline" size={20} color={Colors.text} />
        </View>
        <View style={styles.bilgi}>
          <Text style={styles.isim}>{karakter.isim}</Text>
          <Text style={styles.rol}>{karakter.rol}</Text>
        </View>
      </View>
      <Text style={styles.ifade}>"{karakter.ifade}"</Text>
    </View>
  );
}

const styles = StyleSheet.create({
  kart: {
    backgroundColor: Colors.cardAlt,
    borderRadius: 10,
    padding: 13,
    marginBottom: 10,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  baslikSatiri: {
    flexDirection: "row",
    alignItems: "center",
    marginBottom: 8,
  },
  avatar: {
    width: 38,
    height: 38,
    borderRadius: 19,
    backgroundColor: Colors.accentSoft,
    borderWidth: 1,
    borderColor: Colors.accent,
    alignItems: "center",
    justifyContent: "center",
    marginRight: 10,
  },
  bilgi: {
    flex: 1,
  },
  isim: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: "700",
  },
  rol: {
    color: Colors.secondary,
    fontSize: 12,
  },
  ifade: {
    color: Colors.text,
    fontSize: 13,
    fontStyle: "italic",
    lineHeight: 19,
  },
});
