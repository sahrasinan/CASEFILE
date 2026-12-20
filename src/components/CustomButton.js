import { Pressable, Text, StyleSheet } from "react-native";
import { Colors } from "../constants/Colors";

export default function CustomButton({ title, onPress, variant = "primary", accessibilityLabel }) {
  const isSecondary = variant === "secondary";
  return (
    <Pressable
      onPress={onPress}
      accessibilityRole="button"
      accessibilityLabel={accessibilityLabel || title}
      style={({ pressed }) => [
        styles.button,
        isSecondary && styles.secondary,
        pressed && styles.pressed,
      ]}
    >
      <Text style={[styles.text, isSecondary && styles.secondaryText]}>{title}</Text>
    </Pressable>
  );
}

const styles = StyleSheet.create({
  button: {
    backgroundColor: Colors.accent,
    paddingVertical: 14,
    paddingHorizontal: 18,
    borderRadius: 10,
    alignItems: "center",
    justifyContent: "center",
  },
  secondary: {
    backgroundColor: Colors.cardAlt,
    borderWidth: 1,
    borderColor: Colors.border,
  },
  pressed: {
    opacity: 0.85,
  },
  text: {
    color: Colors.text,
    fontSize: 15,
    fontWeight: "700",
  },
  secondaryText: {
    color: Colors.text,
    fontWeight: "600",
  },
});
