import { View, Text, Pressable, StyleSheet } from "react-native";
import { Ionicons } from "@expo/vector-icons";
import { Colors } from "../constants/Colors";

export default function KanitKarti({ kanit, incelendi, onToggle }) {
  return (
    <Pressable
      onPress={() => onToggle(kanit.id)}
      accessibilityRole="button"
      accessibilityLabel={`${kanit.title} kanıtını incele olarak işaretle`}
      style={[styles.kart, incelendi && styles.incelendiKart]}
    >
      <View style={styles.ustSatir}>
        <Text style={styles.baslik}>{kanit.title}</Text>
        <Ionicons
          name={incelendi ? "checkmark-circle" : "ellipse-outline"}
          size={20}
          color={incelendi ? Colors.success : Colors.secondary}
        />
      </View>
      <Text style={styles.aciklama}>{kanit.description}</Text>
      <Text style={styles.konum}>Konum: {kanit.foundAt}</Text>
    </Pressable>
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
  incelendiKart: {
    borderColor: Colors.success,
  },
  ustSatir: {
    flexDirection: "row",
    justifyContent: "space-between",
    alignItems: "center",
    marginBottom: 6,
  },
  baslik: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: "700",
    flex: 1,
    marginRight: 8,
  },
  aciklama: {
    color: Colors.secondary,
    fontSize: 13,
    lineHeight: 19,
    marginBottom: 6,
  },
  konum: {
    color: Colors.accent,
    fontSize: 12,
    fontWeight: "600",
  },
});
